-- Adiciona colunas de tempo de entrega
alter table public.restaurants
  add column if not exists delivery_time_min int4 default 20,
  add column if not exists delivery_time_max int4 default 40;

-- Atualiza restaurantes existentes com tempos
update public.restaurants set delivery_time_min = 20, delivery_time_max = 35 where id = '11111111-1111-1111-1111-111111111111';
update public.restaurants set delivery_time_min = 30, delivery_time_max = 45 where id = '22222222-2222-2222-2222-222222222222';
update public.restaurants set delivery_time_min = 25, delivery_time_max = 40 where id = '33333333-3333-3333-3333-333333333333';
update public.restaurants set delivery_time_min = 15, delivery_time_max = 25 where id = '44444444-4444-4444-4444-444444444444';

-- =============================================
-- Novos restaurantes
-- =============================================

insert into public.restaurants (id, name, description, latitude, longitude, address, phone, is_open, cuisine_type, delivery_time_min, delivery_time_max) values
  -- Hamburguerias
  ('55555555-5555-5555-5555-555555555555', 'Smash Bros Burger', 'Smash burgers no estilo americano, com blend especial e muito queijo', -23.5490, -46.6310, 'Av. Paulista, 900 - São Paulo', '(11) 99999-0005', true, 'burger', 20, 35),
  ('66666666-6666-6666-6666-666666666666', 'Mad Cow Burgers', 'Burgers gourmet com carne angus e ingredientes importados', -23.5560, -46.6380, 'Rua Consolação, 2500 - São Paulo', '(11) 99999-0006', true, 'burger', 25, 40),

  -- Asiático
  ('77777777-7777-7777-7777-777777777777', 'Ramen Yuki', 'Ramen autêntico com caldo de osso de porco cozido por 12 horas', -23.5480, -46.6290, 'Rua Tomás Gonzaga, 80 - São Paulo', '(11) 99999-0007', true, 'japanese', 30, 50),
  ('88888888-8888-8888-8888-888888888888', 'China Garden', 'Dim sum, pato laqueado e os clássicos da culinária cantonesa', -23.5570, -46.6400, 'Rua Galvão Bueno, 200 - São Paulo', '(11) 99999-0008', true, 'chinese', 35, 55),

  -- Italiano
  ('99999999-9999-9999-9999-999999999999', 'Trattoria Roma', 'Massas artesanais, risotos cremosos e antipasti direto da Itália', -23.5540, -46.6360, 'Rua Bela Cintra, 400 - São Paulo', '(11) 99999-0009', true, 'italian', 30, 45),

  -- Europeu
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Le Bistrot Français', 'Crepes, quiches, crème brûlée e o melhor croissant da cidade', -23.5510, -46.6370, 'Rua Pamplona, 1100 - São Paulo', '(11) 99999-0010', true, 'french', 20, 35),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Tapas Bar Madrid', 'Patatas bravas, jamón serrano, croquetas e vinhos espanhóis', -23.5520, -46.6390, 'Rua Estados Unidos, 600 - São Paulo', '(11) 99999-0011', true, 'spanish', 25, 40),

  -- Brasileiro
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Churrascaria Gaúcha', 'Rodízio completo com cortes premium, picanha e fraldinha na brasa', -23.5550, -46.6350, 'Av. Brigadeiro Faria Lima, 2000 - São Paulo', '(11) 99999-0012', true, 'brazilian', 10, 20),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'Boteco do Zé', 'Petiscos clássicos, feijoada na sexta e chopp gelado 24h', -23.5530, -46.6340, 'Rua Aspicuelta, 300 - São Paulo', '(11) 99999-0013', true, 'brazilian', 20, 30),

  -- Saudável
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Green Bowl', 'Bowls nutritivos, saladas criativas e proteínas magras pra quem cuida da saúde', -23.5495, -46.6320, 'Rua João Cachoeira, 150 - São Paulo', '(11) 99999-0014', true, 'vegan', 15, 25);

-- =============================================
-- Cardápios dos novos restaurantes
-- =============================================

-- Smash Bros Burger
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('bb551111-0000-0000-0000-000000000001', '55555555-5555-5555-5555-555555555555', 'Smash Burgers', 1),
  ('bb551111-0000-0000-0000-000000000002', '55555555-5555-5555-5555-555555555555', 'Extras', 2);
insert into public.products (restaurant_id, category_id, name, description, price) values
  ('55555555-5555-5555-5555-555555555555', 'bb551111-0000-0000-0000-000000000001', 'Single Smash', 'Blend 120g smashado, queijo americano, picles e mostarda', 27.90),
  ('55555555-5555-5555-5555-555555555555', 'bb551111-0000-0000-0000-000000000001', 'Double Smash', 'Dois blends 120g, dois queijos, molho especial da casa', 36.90),
  ('55555555-5555-5555-5555-555555555555', 'bb551111-0000-0000-0000-000000000001', 'Truffle Smash', 'Blend 150g, queijo gruyère, maionese de trufa e rúcula', 42.90),
  ('55555555-5555-5555-5555-555555555555', 'bb551111-0000-0000-0000-000000000002', 'Batata Frita Fina', 'Batata palha crocante, sal e páprica', 13.90),
  ('55555555-5555-5555-5555-555555555555', 'bb551111-0000-0000-0000-000000000002', 'Milkshake', 'Baunilha, chocolate ou morango (400ml)', 18.90);

-- Mad Cow Burgers
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('bb661111-0000-0000-0000-000000000001', '66666666-6666-6666-6666-666666666666', 'Hambúrgueres', 1),
  ('bb661111-0000-0000-0000-000000000002', '66666666-6666-6666-6666-666666666666', 'Bebidas', 2);
insert into public.products (restaurant_id, category_id, name, description, price) values
  ('66666666-6666-6666-6666-666666666666', 'bb661111-0000-0000-0000-000000000001', 'Mad Classic', 'Angus 200g, queijo prato, alface americana e tomate', 34.90),
  ('66666666-6666-6666-6666-666666666666', 'bb661111-0000-0000-0000-000000000001', 'Mad Bacon', 'Angus 200g, bacon artesanal, queijo cheddar inglês, BBQ', 39.90),
  ('66666666-6666-6666-6666-666666666666', 'bb661111-0000-0000-0000-000000000001', 'Veggie Mad', 'Hambúrguer de grão-de-bico, queijo brie, pesto e tomate seco', 33.90),
  ('66666666-6666-6666-6666-666666666666', 'bb661111-0000-0000-0000-000000000002', 'Cerveja Artesanal', 'IPA, Weiss ou Stout (350ml)', 16.90);

-- Ramen Yuki
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('bb771111-0000-0000-0000-000000000001', '77777777-7777-7777-7777-777777777777', 'Ramen', 1),
  ('bb771111-0000-0000-0000-000000000002', '77777777-7777-7777-7777-777777777777', 'Entradas', 2);
insert into public.products (restaurant_id, category_id, name, description, price) values
  ('77777777-7777-7777-7777-777777777777', 'bb771111-0000-0000-0000-000000000001', 'Tonkotsu Ramen', 'Caldo de osso de porco, macarrão ramen, chashu, ovo marinado', 48.90),
  ('77777777-7777-7777-7777-777777777777', 'bb771111-0000-0000-0000-000000000001', 'Shoyu Ramen', 'Caldo à base de shoyu, frango, nori e bambu', 44.90),
  ('77777777-7777-7777-7777-777777777777', 'bb771111-0000-0000-0000-000000000001', 'Miso Ramen', 'Caldo de missô branco, tofu, cogumelos shimeji e manteiga', 46.90),
  ('77777777-7777-7777-7777-777777777777', 'bb771111-0000-0000-0000-000000000002', 'Gyoza (6 un)', 'Guiozas de carne e repolho, molho ponzu', 22.90),
  ('77777777-7777-7777-7777-777777777777', 'bb771111-0000-0000-0000-000000000002', 'Edamame', 'Edamame com flor de sal e gengibre', 15.90);

-- China Garden
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('bb881111-0000-0000-0000-000000000001', '88888888-8888-8888-8888-888888888888', 'Dim Sum', 1),
  ('bb881111-0000-0000-0000-000000000002', '88888888-8888-8888-8888-888888888888', 'Pratos Principais', 2);
insert into public.products (restaurant_id, category_id, name, description, price) values
  ('88888888-8888-8888-8888-888888888888', 'bb881111-0000-0000-0000-000000000001', 'Har Gow (4 un)', 'Trouxinhas de camarão no vapor', 26.90),
  ('88888888-8888-8888-8888-888888888888', 'bb881111-0000-0000-0000-000000000001', 'Siu Mai (4 un)', 'Dumplings de carne e camarão abertos', 24.90),
  ('88888888-8888-8888-8888-888888888888', 'bb881111-0000-0000-0000-000000000002', 'Pato Laqueado (meia)', 'Pato laqueado pekinese com panquecas e molho hoisin', 89.90),
  ('88888888-8888-8888-8888-888888888888', 'bb881111-0000-0000-0000-000000000002', 'Frango com Gengibre', 'Frango salteado, gengibre, pimentão e molho de ostra', 42.90);

-- Trattoria Roma
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('bb991111-0000-0000-0000-000000000001', '99999999-9999-9999-9999-999999999999', 'Massas', 1),
  ('bb991111-0000-0000-0000-000000000002', '99999999-9999-9999-9999-999999999999', 'Risotos', 2),
  ('bb991111-0000-0000-0000-000000000003', '99999999-9999-9999-9999-999999999999', 'Sobremesas', 3);
insert into public.products (restaurant_id, category_id, name, description, price) values
  ('99999999-9999-9999-9999-999999999999', 'bb991111-0000-0000-0000-000000000001', 'Cacio e Pepe', 'Spaghetti, pecorino romano, pimenta preta', 42.90),
  ('99999999-9999-9999-9999-999999999999', 'bb991111-0000-0000-0000-000000000001', 'Carbonara', 'Spaghetti, guanciale, ovo, pecorino', 46.90),
  ('99999999-9999-9999-9999-999999999999', 'bb991111-0000-0000-0000-000000000001', 'Tagliatelle ao Ragù', 'Massa fresca, ragù bolognese cozido por 4h', 52.90),
  ('99999999-9999-9999-9999-999999999999', 'bb991111-0000-0000-0000-000000000002', 'Risoto de Funghi', 'Arroz arbóreo, funghi porcini, parmesão e manteiga', 54.90),
  ('99999999-9999-9999-9999-999999999999', 'bb991111-0000-0000-0000-000000000003', 'Tiramisù', 'Clássico italiano com mascarpone e café', 24.90);

-- Le Bistrot Français
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('bbaa1111-0000-0000-0000-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Crepes Salgados', 1),
  ('bbaa1111-0000-0000-0000-000000000002', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Crepes Doces', 2),
  ('bbaa1111-0000-0000-0000-000000000003', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Clássicos', 3);
insert into public.products (restaurant_id, category_id, name, description, price) values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbaa1111-0000-0000-0000-000000000001', 'Crêpe Jambon-Fromage', 'Presunto de parma, gruyère e béchamel', 34.90),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbaa1111-0000-0000-0000-000000000001', 'Crêpe Saumon', 'Salmão defumado, cream cheese e alcaparras', 39.90),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbaa1111-0000-0000-0000-000000000002', 'Crêpe Nutella', 'Nutella, banana e chantilly', 26.90),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbaa1111-0000-0000-0000-000000000003', 'Crème Brûlée', 'Clássico francês com caramelo crocante', 22.90),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'bbaa1111-0000-0000-0000-000000000003', 'Croissant de Manteiga', 'Croissant folhado da manhã, com geleia de framboesa', 14.90);

-- Tapas Bar Madrid
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('bbbb1111-0000-0000-0000-000000000001', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Tapas Frias', 1),
  ('bbbb1111-0000-0000-0000-000000000002', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Tapas Quentes', 2);
insert into public.products (restaurant_id, category_id, name, description, price) values
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'bbbb1111-0000-0000-0000-000000000001', 'Jamón Serrano', 'Fatias de presunto espanhol curado 18 meses', 38.90),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'bbbb1111-0000-0000-0000-000000000001', 'Pan con Tomate', 'Pão rústico, tomate espanhol, azeite e alho', 18.90),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'bbbb1111-0000-0000-0000-000000000002', 'Patatas Bravas', 'Batatas fritas com molho brava picante e aioli', 28.90),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'bbbb1111-0000-0000-0000-000000000002', 'Croquetas de Jamón', 'Croquetes cremosos de presunto e béchamel (6 un)', 32.90),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'bbbb1111-0000-0000-0000-000000000002', 'Gambas al Ajillo', 'Camarões salteados com azeite, alho e pimenta', 44.90);

-- Churrascaria Gaúcha
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('bbcc1111-0000-0000-0000-000000000001', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'Cortes', 1),
  ('bbcc1111-0000-0000-0000-000000000002', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'Acompanhamentos', 2);
insert into public.products (restaurant_id, category_id, name, description, price) values
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'bbcc1111-0000-0000-0000-000000000001', 'Picanha 300g', 'Picanha premium na brasa, com sal grosso', 74.90),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'bbcc1111-0000-0000-0000-000000000001', 'Fraldinha 250g', 'Fraldinha maturada, grelhada no ponto', 62.90),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'bbcc1111-0000-0000-0000-000000000001', 'Costela Gaúcha (500g)', 'Costela assada por 12h em fogo baixo', 89.90),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'bbcc1111-0000-0000-0000-000000000002', 'Farofa de Bacon', 'Farofa artesanal com bacon crocante', 16.90),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'bbcc1111-0000-0000-0000-000000000002', 'Arroz de Carreteiro', 'Arroz com charque e temperos gaúchos', 22.90);

-- Boteco do Zé
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('bbdd1111-0000-0000-0000-000000000001', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 'Petiscos', 1),
  ('bbdd1111-0000-0000-0000-000000000002', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 'Pratos', 2),
  ('bbdd1111-0000-0000-0000-000000000003', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 'Bebidas', 3);
insert into public.products (restaurant_id, category_id, name, description, price) values
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'bbdd1111-0000-0000-0000-000000000001', 'Bolinho de Bacalhau (8 un)', 'Bolinhos crocantes de bacalhau com catupiry', 29.90),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'bbdd1111-0000-0000-0000-000000000001', 'Isca de Frango', 'Isquinhos crocantes com molho de alho', 24.90),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'bbdd1111-0000-0000-0000-000000000002', 'Feijoada Completa', 'Feijoada com arroz, couve, farofa e laranja (sexta-feira)', 42.90),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'bbdd1111-0000-0000-0000-000000000002', 'Prato Executivo', 'Arroz, feijão, bife acebolado, ovo e salada', 28.90),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'bbdd1111-0000-0000-0000-000000000003', 'Chopp Gelado 400ml', 'Chopp brahma ou antarctica bem gelado', 9.90);

-- Green Bowl
insert into public.categories (id, restaurant_id, name, sort_order) values
  ('bbee1111-0000-0000-0000-000000000001', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Bowls', 1),
  ('bbee1111-0000-0000-0000-000000000002', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Saladas', 2),
  ('bbee1111-0000-0000-0000-000000000003', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Bebidas', 3);
insert into public.products (restaurant_id, category_id, name, description, price) values
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'bbee1111-0000-0000-0000-000000000001', 'Power Bowl', 'Quinoa, frango grelhado, abacate, ovo pochê e tahine', 38.90),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'bbee1111-0000-0000-0000-000000000001', 'Vegan Buddha Bowl', 'Grão-de-bico, tofu, beterraba, couve e limão', 35.90),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'bbee1111-0000-0000-0000-000000000001', 'Salmon Bowl', 'Salmão, edamame, pepino, gergelim e molho ponzu', 44.90),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'bbee1111-0000-0000-0000-000000000002', 'Salada Caesar', 'Alface romana, croutons, parmesão e molho caesar', 29.90),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'bbee1111-0000-0000-0000-000000000003', 'Suco Cold Press', 'Verde detox, laranja com gengibre ou beterraba com maçã', 16.90);
