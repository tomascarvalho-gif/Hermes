export interface Trail {
  slug: string;
  name: string;
  emoji: string;
  description: string;
  color: string;
  cuisines: string[];
}

export const RANDOM_TRAIL_SLUG = 'random';

export const TRAILS: Trail[] = [
  {
    slug: 'hamburgerias',
    name: 'Hamburguerias',
    emoji: '🍔',
    description: 'Smash, artesanal, gourmet — os melhores burgers da cidade num só roteiro.',
    color: '#FF6B35',
    cuisines: ['burger'],
  },
  {
    slug: 'asiatico',
    name: 'Trilha Asiática',
    emoji: '🍜',
    description: 'Sushi, ramen, dim sum e o melhor da culinária oriental.',
    color: '#2D6A9F',
    cuisines: ['japanese', 'asian', 'chinese'],
  },
  {
    slug: 'italiano',
    name: 'Cozinha Italiana',
    emoji: '🍕',
    description: 'De pizzas napolitanas a massas artesanais, un viaggio nella cucina italiana.',
    color: '#C0392B',
    cuisines: ['italian'],
  },
  {
    slug: 'europeu',
    name: 'Sabores Europeus',
    emoji: '🥐',
    description: 'Bistros franceses, tapas espanholas, cervejarias alemãs e mais.',
    color: '#8E44AD',
    cuisines: ['french', 'spanish', 'european', 'german'],
  },
  {
    slug: 'saudavel',
    name: 'Vida Saudável',
    emoji: '🥗',
    description: 'Açaí, sucos naturais, bowls e opções para comer bem.',
    color: '#27AE60',
    cuisines: ['healthy', 'vegan', 'vegetarian'],
  },
  {
    slug: 'brasileiro',
    name: 'Sabores do Brasil',
    emoji: '🇧🇷',
    description: 'Da feijoada ao açaí, um passeio pelos sabores mais autênticos do país.',
    color: '#F39C12',
    cuisines: ['brazilian', 'healthy'],
  },
  {
    slug: 'random',
    name: 'Surpreenda-me!',
    emoji: '🎲',
    description: 'Não sabe o que quer? Deixa o destino escolher. Restaurantes aleatórios te esperam.',
    color: '#E91E8C',
    cuisines: [],
  },
];
