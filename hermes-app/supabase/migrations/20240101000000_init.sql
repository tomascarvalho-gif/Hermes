-- ============================================
-- Hermes App - Schema do Banco de Dados
-- Execute este SQL no Supabase SQL Editor
-- ============================================

-- Tabela de perfis (extensão do auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  phone text,
  created_at timestamptz default now() not null
);

-- Tabela de restaurantes
create table public.restaurants (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text not null default '',
  image_url text,
  latitude float8 not null,
  longitude float8 not null,
  address text not null,
  phone text,
  opening_hours jsonb,
  is_open boolean default true not null,
  created_at timestamptz default now() not null
);

-- Categorias do cardápio
create table public.categories (
  id uuid default gen_random_uuid() primary key,
  restaurant_id uuid references public.restaurants on delete cascade not null,
  name text not null,
  sort_order int4 default 0 not null
);

-- Produtos
create table public.products (
  id uuid default gen_random_uuid() primary key,
  category_id uuid references public.categories on delete cascade not null,
  restaurant_id uuid references public.restaurants on delete cascade not null,
  name text not null,
  description text,
  price numeric(10,2) not null,
  image_url text,
  is_available boolean default true not null
);

-- Pedidos
create table public.orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles on delete set null,
  restaurant_id uuid references public.restaurants on delete set null not null,
  status text default 'pending' not null check (status in ('pending','confirmed','preparing','ready','picked_up')),
  order_type text not null check (order_type in ('dine_in','takeaway')),
  total numeric(10,2) not null,
  payment_method text not null check (payment_method in ('pix','card')),
  payment_status text default 'pending' not null check (payment_status in ('pending','paid')),
  created_at timestamptz default now() not null
);

-- Itens do pedido
create table public.order_items (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references public.orders on delete cascade not null,
  product_id uuid references public.products on delete set null,
  quantity int4 not null check (quantity > 0),
  unit_price numeric(10,2) not null,
  subtotal numeric(10,2) not null
);

-- ============================================
-- Row Level Security (RLS)
-- ============================================

alter table public.profiles enable row level security;
alter table public.restaurants enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Profiles: usuário vê/edita apenas o próprio perfil
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- Restaurantes, categorias, produtos: leitura pública
create policy "Public read restaurants" on public.restaurants
  for select using (true);
create policy "Public read categories" on public.categories
  for select using (true);
create policy "Public read products" on public.products
  for select using (true);

-- Pedidos: usuário vê apenas os próprios
create policy "Users can view own orders" on public.orders
  for select using (auth.uid() = user_id);
create policy "Users can create orders" on public.orders
  for insert with check (auth.uid() = user_id);

-- Itens do pedido: visíveis se o pedido pertence ao usuário
create policy "Users can view own order items" on public.order_items
  for select using (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );
create policy "Users can create order items" on public.order_items
  for insert with check (
    exists (
      select 1 from public.orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );

-- ============================================
-- Trigger: criar perfil automaticamente ao registrar
-- ============================================

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', 'Usuário'));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================
-- Dados de exemplo (seed)
-- ============================================

insert into public.restaurants (id, name, description, latitude, longitude, address, phone, is_open) values
  ('11111111-1111-1111-1111-111111111111', 'Burger House', 'Os melhores hambúrgueres artesanais da cidade', -23.5505, -46.6333, 'Rua Augusta, 1200 - São Paulo', '(11) 99999-0001', true),
  ('22222222-2222-2222-2222-222222222222', 'Sushi Zen', 'Culinária japonesa com ingredientes frescos', -23.5515, -46.6343, 'Rua Oscar Freire, 300 - São Paulo', '(11) 99999-0002', true),
  ('33333333-3333-3333-3333-333333333333', 'Pizza Napoli', 'Pizzas no forno a lenha, estilo napolitano', -23.5525, -46.6323, 'Alameda Santos, 800 - São Paulo', '(11) 99999-0003', false),
  ('44444444-4444-4444-4444-444444444444', 'Açaí da Praça', 'Açaí, sucos naturais e lanches saudáveis', -23.5535, -46.6353, 'Rua Haddock Lobo, 500 - São Paulo', '(11) 99999-0004', true);

-- Categorias e produtos do Burger House
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('aaaa1111-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'Hambúrgueres', 1),
  ('aaaa1111-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'Acompanhamentos', 2),
  ('aaaa1111-0000-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', 'Bebidas', 3);

insert into public.products (restaurant_id, category_id, name, description, price) values
  ('11111111-1111-1111-1111-111111111111', 'aaaa1111-0000-0000-0000-000000000001', 'Classic Burger', 'Pão brioche, blend 180g, queijo cheddar, alface e tomate', 28.90),
  ('11111111-1111-1111-1111-111111111111', 'aaaa1111-0000-0000-0000-000000000001', 'Smash Burger', 'Pão australiano, 2x smash 90g, queijo, cebola caramelizada', 32.90),
  ('11111111-1111-1111-1111-111111111111', 'aaaa1111-0000-0000-0000-000000000001', 'Chicken Burger', 'Frango empanado crocante, maionese especial, coleslaw', 26.90),
  ('11111111-1111-1111-1111-111111111111', 'aaaa1111-0000-0000-0000-000000000002', 'Batata Frita', 'Porção de batata frita crocante', 14.90),
  ('11111111-1111-1111-1111-111111111111', 'aaaa1111-0000-0000-0000-000000000002', 'Onion Rings', 'Anéis de cebola empanados', 16.90),
  ('11111111-1111-1111-1111-111111111111', 'aaaa1111-0000-0000-0000-000000000003', 'Refrigerante 350ml', 'Coca-Cola, Guaraná ou Sprite', 7.90),
  ('11111111-1111-1111-1111-111111111111', 'aaaa1111-0000-0000-0000-000000000003', 'Suco Natural', 'Laranja, limão ou abacaxi', 10.90);

-- Categorias e produtos do Sushi Zen
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('aaaa2222-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', 'Combinados', 1),
  ('aaaa2222-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222', 'Temakis', 2),
  ('aaaa2222-0000-0000-0000-000000000003', '22222222-2222-2222-2222-222222222222', 'Bebidas', 3);

insert into public.products (restaurant_id, category_id, name, description, price) values
  ('22222222-2222-2222-2222-222222222222', 'aaaa2222-0000-0000-0000-000000000001', 'Combo 15 peças', 'Mix de sushi, sashimi e hot roll', 49.90),
  ('22222222-2222-2222-2222-222222222222', 'aaaa2222-0000-0000-0000-000000000001', 'Combo 30 peças', 'Seleção premium com salmão, atum e camarão', 89.90),
  ('22222222-2222-2222-2222-222222222222', 'aaaa2222-0000-0000-0000-000000000002', 'Temaki Salmão', 'Salmão fresco, cream cheese e cebolinha', 24.90),
  ('22222222-2222-2222-2222-222222222222', 'aaaa2222-0000-0000-0000-000000000002', 'Temaki Camarão', 'Camarão empanado, abacate e molho especial', 27.90),
  ('22222222-2222-2222-2222-222222222222', 'aaaa2222-0000-0000-0000-000000000003', 'Chá Gelado', 'Chá verde ou chá de lichia', 9.90);

-- Categorias e produtos da Pizza Napoli
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('aaaa3333-0000-0000-0000-000000000001', '33333333-3333-3333-3333-333333333333', 'Pizzas Tradicionais', 1),
  ('aaaa3333-0000-0000-0000-000000000002', '33333333-3333-3333-3333-333333333333', 'Pizzas Especiais', 2);

insert into public.products (restaurant_id, category_id, name, description, price) values
  ('33333333-3333-3333-3333-333333333333', 'aaaa3333-0000-0000-0000-000000000001', 'Margherita', 'Molho de tomate, mussarela de búfala, manjericão', 44.90),
  ('33333333-3333-3333-3333-333333333333', 'aaaa3333-0000-0000-0000-000000000001', 'Pepperoni', 'Molho, mussarela, pepperoni artesanal', 48.90),
  ('33333333-3333-3333-3333-333333333333', 'aaaa3333-0000-0000-0000-000000000002', 'Tartufo', 'Creme de trufa, cogumelos, parmesão', 59.90);

-- Categorias e produtos do Açaí da Praça
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('aaaa4444-0000-0000-0000-000000000001', '44444444-4444-4444-4444-444444444444', 'Açaí', 1),
  ('aaaa4444-0000-0000-0000-000000000002', '44444444-4444-4444-4444-444444444444', 'Sucos', 2);

insert into public.products (restaurant_id, category_id, name, description, price) values
  ('44444444-4444-4444-4444-444444444444', 'aaaa4444-0000-0000-0000-000000000001', 'Açaí 300ml', 'Açaí batido com banana, granola e leite condensado', 16.90),
  ('44444444-4444-4444-4444-444444444444', 'aaaa4444-0000-0000-0000-000000000001', 'Açaí 500ml', 'Açaí com 3 acompanhamentos à escolha', 22.90),
  ('44444444-4444-4444-4444-444444444444', 'aaaa4444-0000-0000-0000-000000000002', 'Suco Detox', 'Couve, limão, gengibre e maçã', 12.90),
  ('44444444-4444-4444-4444-444444444444', 'aaaa4444-0000-0000-0000-000000000002', 'Vitamina de Banana', 'Banana, aveia, mel e leite', 11.90);
