export type MenuFilterCategory =
  | 'all'
  | 'coffees'
  | 'cappuccinos_drinks'
  | 'bruschettas'
  | 'dishes_desserts';

export type RawMenuCategory =
  | 'coffees'
  | 'cappuccinos'
  | 'drinks'
  | 'bruschettas'
  | 'meats'
  | 'food_brunch';

export interface MenuItem {
  id: string;
  name: string;
  category: RawMenuCategory;
  filterGroup: Exclude<MenuFilterCategory, 'all'>;
  categoryLabel: string;
  description: string;
  price: number;
  tags: string[];
  isChefSpecial?: boolean;
  isBestseller?: boolean;
  score?: number;
  details?: {
    origin?: string;
    roast?: string;
    altitude?: string;
    notes?: string[];
    prepMethod?: string;
    serves?: string;
    pairing?: string;
  };
  customizableOptions?: {
    milk?: string[];
    temperature?: string[];
    sweetness?: string[];
  };
}

export interface Ambiente {
  id: 'salao' | 'varanda' | 'barista' | 'lounge';
  name: string;
  shortName: string;
  capacity: string;
  description: string;
  vibe: string;
  highlights: string[];
}

export interface CoffeeMicrolot {
  id: string;
  name: string;
  region: string;
  variety: string;
  process: string;
  altitude: string;
  scaScore: number;
  sensoryNotes: string[];
  roastLevel: string;
}

export interface HighlightItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  editionLabel: string;
  comment: string;
  rating: number;
  favoriteItem: string;
  avatarVariant: 'helena' | 'lucas' | 'camila';
}

export const MENU_FILTER_TABS: { id: MenuFilterCategory; label: string }[] = [
  { id: 'all', label: 'Tudo do Cardápio' },
  { id: 'coffees', label: 'Cafés Especiais' },
  { id: 'cappuccinos_drinks', label: 'Cappuccinos & Bebidas' },
  { id: 'bruschettas', label: 'Bruschettas' },
  { id: 'dishes_desserts', label: 'Pratos & Sobremesas' },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. CAFÉS ESPECIAIS
  {
    id: 'cafe-geisha',
    name: 'V60 Geisha do Cerrado Mineiro',
    category: 'coffees',
    filterGroup: 'coffees',
    categoryLabel: 'Café Especial · Serra do Salitre, MG',
    description:
      'Extração artesanal no método V60. Grãos raros com acidez cítrica brilhante, notas florais de jasmim, bergamota e mel silvestre.',
    price: 24.9,
    tags: ['SCA 90 pts', 'Microlote Raro', '100% Arábica'],
    isChefSpecial: true,
    score: 90,
    details: {
      origin: 'Serra do Salitre - MG',
      roast: 'Média Clara',
      altitude: '1.250m',
      notes: ['Jasmim', 'Bergamota', 'Mel Silvestre', 'Pêssego'],
      prepMethod: 'Hario V60 (Filtro de Papel Japonês)',
      serves: '250ml individual',
      pairing: 'Harmoniza com Torta de Nozes ou Bruschetta di Parma',
    },
    customizableOptions: {
      temperature: ['Quente (92°C)', 'Levemente Morno (80°C)'],
    },
  },
  {
    id: 'cafe-espresso-duplo',
    name: 'Espresso Ristretto Duplo Barista',
    category: 'coffees',
    filterGroup: 'coffees',
    categoryLabel: 'Café Especial · Mantiqueira de Minas',
    description:
      'Tiragem curta e concentrada com crema aveludada espessa. Notas intensas de cacau 70%, nozes tostadas e final doce de rapadura.',
    price: 14.0,
    tags: ['Crema Dourada', 'Bourbon Amarelo', 'Clássico'],
    isBestseller: true,
    score: 88,
    details: {
      origin: 'Mantiqueira de Minas - MG',
      roast: 'Média',
      altitude: '1.300m',
      notes: ['Cacau', 'Caramelo Toffee', 'Avelã'],
      prepMethod: 'Máquina La Marzocco Linea PB',
      serves: '50ml duplo',
      pairing: 'Acompanha água gaseificada e mini financier de amêndoas',
    },
  },
  {
    id: 'cafe-aeropress',
    name: 'Aeropress Bourbon Vermelho Fermentado',
    category: 'coffees',
    filterGroup: 'coffees',
    categoryLabel: 'Café Especial · Alta Mogiana, SP',
    description:
      'Processo de fermentação anaeróbica por 72h. Corpo sedoso, acidez málica suculenta e retrogosto prolongado de frutas vermelhas.',
    price: 22.0,
    tags: ['Fermentado', 'SCA 89 pts', 'Filtrado sob Pressão'],
    score: 89,
    details: {
      origin: 'Alta Mogiana - SP',
      roast: 'Média Clara',
      altitude: '1.180m',
      notes: ['Morango Silvestre', 'Vinho do Porto', 'Cacau Fino'],
      prepMethod: 'Aeropress Invertida',
      serves: '220ml',
      pairing: 'Harmoniza com Cheesecake de Pistache',
    },
  },
  {
    id: 'cafe-french-press',
    name: 'Prensa Francesa Catuaí 88+',
    category: 'coffees',
    filterGroup: 'coffees',
    categoryLabel: 'Café Especial · Caparaó, ES',
    description:
      'Infusão completa sem filtro de papel, preservando os óleos essenciais naturais do grão. Sabor denso, encorpado e aveludado.',
    price: 26.0,
    tags: ['Para Compartilhar', 'Corpo Denso'],
    score: 88,
    details: {
      origin: 'Caparaó - ES',
      roast: 'Média',
      altitude: '1.400m',
      notes: ['Chocolate Trufado', 'Cana de Açúcar', 'Castanhas'],
      prepMethod: 'French Press Bodum (4 min infusão)',
      serves: '450ml (serve até 2 pessoas)',
    },
  },

  // 2. CAPPUCCINOS & BEBIDAS
  {
    id: 'cappuccino-italiano',
    name: 'Cappuccino Tradizionale Italiano',
    category: 'cappuccinos',
    filterGroup: 'cappuccinos_drinks',
    categoryLabel: 'Cappuccino · Blend Autoral Coffe',
    description:
      'Proporção áurea italiana: 1/3 de espresso nobre, 1/3 de leite vaporizado sedoso e 1/3 de microespuma aveludada, finalizado com cacau puro.',
    price: 18.5,
    tags: ['Mais Pedido', 'Receita Italiana', 'Latte Art'],
    isBestseller: true,
    details: {
      origin: 'Blend Autoral Coffe',
      serves: '200ml em xícara de porcelana italiana',
      pairing: 'Perfeito com Croissant Francês',
    },
    customizableOptions: {
      milk: ['Leite Integral Fazenda', 'Leite de Aveia Orgânica (+R$ 4)', 'Leite de Amêndoas (+R$ 4)'],
      sweetness: ['Sem Açúcar', 'Açúcar Demerara Orgânico', 'Mel Silvestre'],
    },
  },
  {
    id: 'cappuccino-caramel-salgado',
    name: 'Salted Caramel Macchiato Gourmet',
    category: 'cappuccinos',
    filterGroup: 'cappuccinos_drinks',
    categoryLabel: 'Cappuccino · Caramelo & Flor de Sal',
    description:
      'Leite vaporizado aromatizado com fava de baunilha de Madagascar, espresso intenso e calda artesanal de caramelo com flor de sal de Guérande.',
    price: 24.0,
    tags: ['Autoral', 'Flor de Sal', 'Caramelo Artesanal'],
    isChefSpecial: true,
    details: {
      serves: '280ml em copo duplo térmico',
      notes: ['Caramelo Queimado', 'Baunilha Natural', 'Sal Maldon'],
    },
    customizableOptions: {
      milk: ['Leite Integral Fazenda', 'Leite de Aveia Orgânica (+R$ 4)'],
      temperature: ['Quente', 'Versão Iced com Gelo de Café'],
    },
  },
  {
    id: 'cappuccino-velvet-hazelnut',
    name: 'Hazelnut Praliné Velvet Latte',
    category: 'cappuccinos',
    filterGroup: 'cappuccinos_drinks',
    categoryLabel: 'Latte · Avelã Piemonte',
    description:
      'Pasta pura de avelãs piemontesas tostadas mesclada ao leite emulsionado, duplo ristretto e cobertura de crocante de castanhas.',
    price: 26.5,
    tags: ['Avelã Piemonte', 'Praliné Crocante'],
    customizableOptions: {
      milk: ['Leite Integral Fazenda', 'Leite de Aveia', 'Leite de Castanha'],
    },
  },
  {
    id: 'cappuccino-mocha-belga',
    name: 'Mocha Supreme Chocolate Belga 70%',
    category: 'cappuccinos',
    filterGroup: 'cappuccinos_drinks',
    categoryLabel: 'Cappuccino · Callebaut 70%',
    description:
      'Ganache aveludada de chocolate belga Callebaut 70%, espresso encorpado, leite cremoso e raspas finas de chocolate amargo.',
    price: 25.0,
    tags: ['Chocolate Callebaut', 'Indulgência'],
    customizableOptions: {
      milk: ['Leite Integral', 'Leite de Aveia', 'Leite de Amêndoas'],
    },
  },
  {
    id: 'drink-espresso-tonic',
    name: 'Espresso Tonic Botânico & Limão Siciliano',
    category: 'drinks',
    filterGroup: 'cappuccinos_drinks',
    categoryLabel: 'Bebida da Casa · Botânico & Gelado',
    description:
      'Água tônica artesanal, gelo cristalino, shot duplo de espresso Geisha extraído na hora, alecrim tostado no maçarico e twist de limão siciliano.',
    price: 22.0,
    tags: ['Refrescante', 'Tônica Artesanal', 'Zero Álcool'],
    isBestseller: true,
    details: {
      notes: ['Cítrico', 'Borbulhante', 'Equilíbrio Doce-Amargo'],
    },
  },
  {
    id: 'drink-affogato-supremo',
    name: 'Affogato al Caffè com Gelato de Baunilha',
    category: 'drinks',
    filterGroup: 'cappuccinos_drinks',
    categoryLabel: 'Bebida & Sobremesa · Gelato Italiano',
    description:
      'Duas bolas de gelato artesanal de fava pura de baunilha afogadas em espresso ristretto fervente, com praliné de amêndoas e wafer.',
    price: 23.5,
    tags: ['Gelato Italiano', 'Quente & Frio'],
    isChefSpecial: true,
  },
  {
    id: 'drink-irish-coffee-gourmet',
    name: 'Irish Coffee Autoral com Whiskey 12 Anos',
    category: 'drinks',
    filterGroup: 'cappuccinos_drinks',
    categoryLabel: 'Drink Clássico · Whiskey 12 Anos',
    description:
      'Café filtrado na French Press bem quente, Jameson Black Barrel, açúcar mascavo caramelizado e creme fresco batido à mão com noz-moscada.',
    price: 36.0,
    tags: ['Drink Alcoólico', 'Whiskey 12 Anos'],
  },
  {
    id: 'drink-cha-hibisco-frutas',
    name: 'Infusão Gelada de Hibisco, Lichia & Frutas',
    category: 'drinks',
    filterGroup: 'cappuccinos_drinks',
    categoryLabel: 'Infusão Fria · 18h de Extração',
    description:
      'Chá orgânico preparado a frio por 18 horas com flor de hibisco egípcio, xarope de lichia, morangos frescos e hortelã da nossa horta.',
    price: 19.0,
    tags: ['Antioxidante', 'Gelado'],
  },

  // 3. BRUSCHETTAS & ENTRADAS
  {
    id: 'bruschetta-parma-figo',
    name: 'Bruschetta di Parma, Figos & Gorgonzola',
    category: 'bruschettas',
    filterGroup: 'bruschettas',
    categoryLabel: 'Bruschetta · Pão Levain na Lenha',
    description:
      'Três fatias de pão levain tostado, queijo gorgonzola dolce derretido, presunto di Parma 24 meses, figos caramelizados e redução balsâmica.',
    price: 46.0,
    tags: ['Presunto di Parma', 'Fermentação Natural', 'Chef Signature'],
    isChefSpecial: true,
    details: {
      serves: 'Porção com 3 unidades fartas',
      pairing: 'Harmoniza com Espresso Tonic ou Pinot Noir',
    },
  },
  {
    id: 'bruschetta-pomodoro-basilico',
    name: 'Bruschetta Pomodoro & Stracciatella',
    category: 'bruschettas',
    filterGroup: 'bruschettas',
    categoryLabel: 'Bruschetta · Vegetariana',
    description:
      'Pão rústico artesanal com tomates sweet grape confitados em azeite extravirgem, stracciatella de búfala fresca e pesto de manjericão.',
    price: 38.0,
    tags: ['Vegetariano', 'Azeite Extravirgem'],
    isBestseller: true,
    details: {
      serves: 'Porção com 3 unidades',
    },
  },
  {
    id: 'bruschetta-cogumelos-trufas',
    name: 'Bruschetta de Cogumelos & Azeite Trufado',
    category: 'bruschettas',
    filterGroup: 'bruschettas',
    categoryLabel: 'Bruschetta · Trufas Brancas',
    description:
      'Mix de cogumelos frescos (Shimeji, Paris e Portobello) salteados no vinho branco com manteiga noisette, tomilho e azeite trufado.',
    price: 44.0,
    tags: ['Cogumelos Frescos', 'Azeite Trufado'],
    details: {
      serves: 'Porção com 3 unidades',
    },
  },
  {
    id: 'tabua-antepastos-gourmet',
    name: 'Tábua Aura: Queijos & Geleia de Café',
    category: 'bruschettas',
    filterGroup: 'bruschettas',
    categoryLabel: 'Entrada · Para Compartilhar',
    description:
      'Queijo da Canastra maturado 180 dias, queijo de cabra, salame trufado, castanhas glaceadas e nossa geleia artesanal de café com pimenta rosa.',
    price: 68.0,
    tags: ['Para Compartilhar', 'Geleia de Café'],
  },

  // 4. PRATOS & SOBREMESAS
  {
    id: 'carne-mignon-molho-cafe',
    name: 'Medalhão de Mignon ao Demi-Glace de Café',
    category: 'meats',
    filterGroup: 'dishes_desserts',
    categoryLabel: 'Prato Principal · Assinatura da Casa',
    description:
      'Filé mignon grelhado ao ponto do chef com manteiga de ervas, molho demi-glace reduzido com café Bourbon e risoto al parmigiano reggiano.',
    price: 89.0,
    tags: ['Prato Assinatura', 'Molho de Café', 'Mignon Nobre'],
    isChefSpecial: true,
    isBestseller: true,
    details: {
      serves: 'Individual generoso (220g)',
      pairing: 'Harmoniza com Espresso Ristretto ao final',
      notes: ['Corte nobre alto', 'Redução de 36 horas'],
    },
    customizableOptions: {
      temperature: ['Ao Ponto para Menos', 'Ao Ponto do Chef', 'Ao Ponto para Mais'],
    },
  },
  {
    id: 'carne-ancho-angus',
    name: 'Bife Ancho Black Angus Grelhado na Brasa',
    category: 'meats',
    filterGroup: 'dishes_desserts',
    categoryLabel: 'Prato Principal · Brasa 300g',
    description:
      'Corte nobre com marmoreio exuberante (300g), batatas rústicas com alecrim e alho confitado, chimichurri da casa e farofa de castanha de caju.',
    price: 98.0,
    tags: ['Black Angus', '300g Marmoreio Alto'],
    customizableOptions: {
      temperature: ['Malpassado', 'Ao Ponto do Chef', 'Bem Passado'],
    },
  },
  {
    id: 'carne-ragu-costela',
    name: 'Ragù de Costela 12h com Polenta Cremosa',
    category: 'meats',
    filterGroup: 'dishes_desserts',
    categoryLabel: 'Prato Principal · Cozimento Lento',
    description:
      'Costela desfiada após 12 horas em vinho tinto encorpado e ervas, servida sobre polenta cremosa de milho crioulo com queijo taleggio.',
    price: 76.0,
    tags: ['Cozimento 12h', 'Conforto Gourmet'],
  },
  {
    id: 'brunch-toast-salmao',
    name: 'Tartine de Salmão Defumado & Ovo Poché',
    category: 'food_brunch',
    filterGroup: 'dishes_desserts',
    categoryLabel: 'Brunch · Pão Sourdough',
    description:
      'Sourdough grelhado no azeite, cream cheese de limão siciliano, abacate hass, salmão curado na casa, ovo poché e sementes de abóbora.',
    price: 48.0,
    tags: ['Brunch Perfeito', 'Salmão Curado'],
    isBestseller: true,
  },
  {
    id: 'brunch-croissant-brie-mel',
    name: 'Croissant Francês com Brie & Mel Trufado',
    category: 'food_brunch',
    filterGroup: 'dishes_desserts',
    categoryLabel: 'Padaria · Manteiga Francesa',
    description:
      'Massa folhada artesanal assada diariamente, queijo brie derretido, nozes douradas e fio generoso de mel de acácia infundido com trufas.',
    price: 38.0,
    tags: ['Folhado Francês', 'Queijo Brie'],
  },
  {
    id: 'doce-tiramisu-tradicional',
    name: 'Tiramisù Clássico Veneziano ao Marsala',
    category: 'food_brunch',
    filterGroup: 'dishes_desserts',
    categoryLabel: 'Sobremesa · Receita Original',
    description:
      'Biscoitos savoiardi embebidos em espresso intenso Coffe e vinho Marsala DOC, creme sedoso de mascarpone fresco e cacau holandês 100%.',
    price: 32.0,
    tags: ['Mascarpone Italiano', 'Sobremesa Ícone'],
    isChefSpecial: true,
    isBestseller: true,
  },
  {
    id: 'doce-cheesecake-pistache',
    name: 'Cheesecake Basca de Pistache de Bronte',
    category: 'food_brunch',
    filterGroup: 'dishes_desserts',
    categoryLabel: 'Sobremesa · Pistache Siciliano',
    description:
      'Centro ultra cremoso assado em alta temperatura, base crocante de amêndoas e calda fluida de pistache siciliano com pedaços tostados.',
    price: 34.0,
    tags: ['Pistache Siciliano', 'Textura Aveludada'],
  },
  {
    id: 'doce-torta-nozes-chocolate',
    name: 'Torta Rústica de Nozes Pecan & Ganache 70%',
    category: 'food_brunch',
    filterGroup: 'dishes_desserts',
    categoryLabel: 'Sobremesa · Chocolate Amargo',
    description:
      'Massa sablée crocante com recheio de nozes pecan caramelizadas na fava de baunilha, finalizada com ganache de chocolate 70% e flor de sal.',
    price: 29.0,
    tags: ['Nozes Pecan', 'Chocolate Intenso'],
  },
];

export const AMBIENTES: Ambiente[] = [
  {
    id: 'salao',
    name: 'Salão Clássico Nobre',
    shortName: 'Salão Clássico',
    capacity: '45 lugares',
    description:
      'Acabamentos em madeira de demolição, poltronas em couro conhaque, mesas espaçosas e iluminação quente de 2400K que convida à conversa sem pressa.',
    vibe: 'Ideal para almoços gourmet, leitura e encontros memoráveis',
    highlights: ['Poltronas em couro conhaque', 'Acústica suave de salão', 'Serviço completo de bistrô'],
  },
  {
    id: 'varanda',
    name: 'Varanda Jardim',
    shortName: 'Varanda Jardim',
    capacity: '28 lugares',
    description:
      'Ambiente arejado cercado por folhagens tropicais, horta de ervas aromáticas frescas e piso em pedra rústica sob pergolado de madeira — totalmente pet friendly.',
    vibe: 'Perfeito para manhãs de sol, brunch de domingo e pets',
    highlights: ['Horta de ervas frescas', 'Espaço Pet Friendly', 'Luz natural filtrada'],
  },
  {
    id: 'barista',
    name: 'Balcão de Extrações',
    shortName: 'Balcão de Extrações',
    capacity: '10 banquetas',
    description:
      'Sente-se em frente à bancada de mármore travertino e acompanhe de perto o ritual dos baristas nos métodos V60, Aeropress, Prensa Francesa e Chemex.',
    vibe: 'Experiência imersiva para coffee lovers e degustações guiadas',
    highlights: ['Ritual ao vivo no V60', 'Conversa direta com baristas', 'Degustação de microlotes'],
  },
  {
    id: 'lounge',
    name: 'Lounge Coworking',
    shortName: 'Lounge Coworking',
    capacity: '18 estações',
    description:
      'Espaço silencioso com isolamento acústico refinado, tomadas em todas as mesas, fibra óptica dedicada de 500Mbps e cafés servidos diretamente na sua estação.',
    vibe: 'Produtividade com espresso de qualidade e alta concentração',
    highlights: ['Tomadas em todas as mesas', 'Fibra 500Mbps dedicada', 'Silêncio confortável'],
  },
];

export const COFFEE_MICROLOTS: CoffeeMicrolot[] = [
  {
    id: 'micro-1',
    name: 'Fazenda Santa Inês — Geisha',
    region: 'Serra da Mantiqueira, MG',
    variety: 'Geisha 100% Arábica',
    process: 'Natural Fermentado Anaeróbico',
    altitude: '1.350m',
    scaScore: 90.5,
    sensoryNotes: ['Flor de Laranjeira', 'Pêssego Maduro', 'Mel', 'Acidez Cítrica Sedosa'],
    roastLevel: 'Clara Nobre',
  },
  {
    id: 'micro-2',
    name: 'Sítio Boa Vista — Bourbon Amarelo',
    region: 'Cerrado Mineiro, MG',
    variety: 'Bourbon Amarelo',
    process: 'Cereja Descascado (Honey)',
    altitude: '1.200m',
    scaScore: 88.5,
    sensoryNotes: ['Doce de Leite', 'Chocolate ao Leite', 'Nozes', 'Final Doce'],
    roastLevel: 'Média Clássica',
  },
  {
    id: 'micro-3',
    name: 'Chapada Diamantina — Catuaí Rubi',
    region: 'Chapada Diamantina, BA',
    variety: 'Catuaí Vermelho & Rubi',
    process: 'Natural ao Sol em Terreiro Suspenso',
    altitude: '1.420m',
    scaScore: 89.0,
    sensoryNotes: ['Frutas Silvestres', 'Cacau 70%', 'Vinho Tinto', 'Corpo Aveludado'],
    roastLevel: 'Média Equilibrada',
  },
];

export const DIFERENCIAIS: HighlightItem[] = [
  {
    number: '01',
    title: 'Grãos Selecionados',
    subtitle: 'Classificação SCA 88+ pts',
    description:
      'Trabalhamos exclusivamente com microlotes rastreados diretamente de fazendas familiares brasileiras premiadas, com colheita seletiva manual e comércio justo.',
  },
  {
    number: '02',
    title: 'Torrefação Artesanal',
    subtitle: 'Lotes de 5kg semanais',
    description:
      'Torramos semanalmente em tambor de ferro fundido para preservar os óleos aromáticos voláteis de cada safra e calibrar a água com magnésio e pH ideais.',
  },
  {
    number: '03',
    title: 'Gastronomia Autoral',
    subtitle: 'Fermentação natural & brasa',
    description:
      'Cozinha assinada por chefs que unem pães levain assados diariamente no forno de lastro, bruschettas clássicas e cortes nobres ao perfil sensorial de cada café.',
  },
  {
    number: '04',
    title: 'Experiência Acolhedora',
    subtitle: 'Hospitalidade & tempo lento',
    description:
      'Quatro ambientes pensados para o prazer da pausa: acústica confortável, iluminação quente, música clássica em vinil e atendimento atencioso do primeiro gole à sobremesa.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Helena Montenegro',
    role: 'Crítica Gastronômica & Sommelier',
    editionLabel: 'Gazeta da Mesa · Ed. Outono',
    comment:
      'A precisão na extração do café Geisha e a união do filet mignon com redução de café Bourbon elevam a Coffe ao patamar das melhores cafeterias bistrô do país. Uma atmosfera impecável.',
    rating: 5,
    favoriteItem: 'Medalhão ao Demi-Glace de Café & Geisha V60',
    avatarVariant: 'helena',
  },
  {
    id: '2',
    name: 'Dr. Lucas Sampaio',
    role: 'Arquiteto & Cliente Frequente',
    editionLabel: 'Caderno dos Jardins · Crônica 14',
    comment:
      'O cuidado com o ambiente em tons terrosos, madeira nobre e iluminação quente torna cada reunião de trabalho ou tarde de leitura um momento de paz absoluto. A bruschetta de figos é divina.',
    rating: 5,
    favoriteItem: 'Bruschetta di Parma com Figos',
    avatarVariant: 'lucas',
  },
  {
    id: '3',
    name: 'Camila Rossi',
    role: 'Barista Certificada SCA',
    editionLabel: 'Almanaque do Grão · Destaque',
    comment:
      'Pouquíssimos lugares tratam a água com o nível de filtragem e mineralização que eles aplicam. O espresso tem uma doçura natural indescritível sem qualquer amargor residual.',
    rating: 5,
    favoriteItem: 'Espresso Ristretto Duplo',
    avatarVariant: 'camila',
  },
];

export interface TableDayOption {
  id: 'segunda' | 'terca' | 'quarta' | 'quinta' | 'sexta' | 'sabado' | 'domingo';
  shortLabel: string;
  label: string;
  isOpen: boolean;
  hoursLabel: string;
}

export type SlotAvailabilityStatus = 'available' | 'limited' | 'full';

export interface TableTimeSlot {
  time: string;
  periodLabel: string;
  spokenTime: string;
  status: SlotAvailabilityStatus;
  statusLabel: string;
  tablesLeft: number;
}

export const WEEK_DAYS: TableDayOption[] = [
  { id: 'terca', shortLabel: 'Ter', label: 'Terça-feira', isOpen: true, hoursLabel: '08h00 às 21h00' },
  { id: 'quarta', shortLabel: 'Qua', label: 'Quarta-feira', isOpen: true, hoursLabel: '08h00 às 21h00' },
  { id: 'quinta', shortLabel: 'Qui', label: 'Quinta-feira', isOpen: true, hoursLabel: '08h00 às 21h00' },
  { id: 'sexta', shortLabel: 'Sex', label: 'Sexta-feira', isOpen: true, hoursLabel: '08h00 às 21h00' },
  { id: 'sabado', shortLabel: 'Sáb', label: 'Sábado', isOpen: true, hoursLabel: '08h30 às 22h00' },
  { id: 'domingo', shortLabel: 'Dom', label: 'Domingo', isOpen: true, hoursLabel: '08h30 às 22h00' },
  { id: 'segunda', shortLabel: 'Seg', label: 'Segunda-feira', isOpen: false, hoursLabel: 'Fechado (Torrefação)' },
];

const BASE_TIME_SLOTS: {
  time: string;
  periodLabel: string;
  spokenTime: string;
  weekendOnly?: boolean;
  weekdayOnly?: boolean;
}[] = [
  { time: '09:00', periodLabel: 'Manhã · Brunch', spokenTime: '9 da manhã' },
  { time: '10:30', periodLabel: 'Meio da manhã', spokenTime: '10h30' },
  { time: '12:30', periodLabel: 'Almoço Bistrô', spokenTime: '12h30' },
  { time: '14:00', periodLabel: '2 da tarde', spokenTime: '2 da tarde' },
  { time: '16:30', periodLabel: 'Café da tarde', spokenTime: '16h30' },
  { time: '18:30', periodLabel: 'Fim de tarde', spokenTime: '18h30' },
  { time: '20:00', periodLabel: 'Noite · Jantar', spokenTime: '8 da noite' },
];

export function getTableSlots(
  dayId: TableDayOption['id'],
  zoneId: Ambiente['id'],
  guests: number
): TableTimeSlot[] {
  const day = WEEK_DAYS.find((d) => d.id === dayId);
  if (!day || !day.isOpen) return [];

  const isWeekend = dayId === 'sabado' || dayId === 'domingo';

  return BASE_TIME_SLOTS.map((slot, index) => {
    // Balcão de Extrações comporta grupos menores (máx. 4 pessoas juntas)
    if (zoneId === 'barista' && guests > 4) {
      return {
        time: slot.time,
        periodLabel: slot.periodLabel,
        spokenTime: slot.spokenTime,
        status: 'full',
        statusLabel: 'Grupo acima de 4 no balcão',
        tablesLeft: 0,
      };
    }

    // Disponibilidade determinística realista por dia, ambiente e horário
    const seed =
      dayId.charCodeAt(0) +
      zoneId.charCodeAt(0) * 3 +
      index * 7 +
      (guests >= 6 ? 2 : 0);

    let status: SlotAvailabilityStatus = 'available';
    let tablesLeft = 4 + (seed % 3);

    // Horários de pico no almoço/tarde de fim de semana
    if (isWeekend && (slot.time === '12:30' || slot.time === '16:30')) {
      if (zoneId === 'varanda' && slot.time === '12:30') {
        status = 'full';
        tablesLeft = 0;
      } else {
        status = 'limited';
        tablesLeft = 2;
      }
    } else if (slot.time === '14:00') {
      // 14:00 (2 da tarde) disponível com destaque para seleção imediata
      status = zoneId === 'varanda' && isWeekend ? 'limited' : 'available';
      tablesLeft = zoneId === 'varanda' && isWeekend ? 2 : 5;
    } else if (seed % 6 === 0) {
      status = 'full';
      tablesLeft = 0;
    } else if (seed % 3 === 0) {
      status = 'limited';
      tablesLeft = 2;
    }

    const statusLabel =
      status === 'available'
        ? `Disponível (${tablesLeft} mesas)`
        : status === 'limited'
          ? `Últimas ${tablesLeft} mesas`
          : 'Lotado';

    return {
      time: slot.time,
      periodLabel: slot.periodLabel,
      spokenTime: slot.spokenTime,
      status,
      statusLabel,
      tablesLeft,
    };
  });
}

export const CAFE_INFO = {
  brandName: 'Coffe',
  tagline: 'Cafeteria, Torrefação & Bistrô Artesanal',
  address: 'Alameda dos Cafés Nobres, 450',
  neighborhood: 'Jardins — São Paulo / SP',
  hoursWeek: 'Terça a Sexta · 08h00 às 21h00',
  hoursWeekend: 'Sábados, Domingos e Feriados · 08h30 às 22h00 (Brunch até 16h)',
  phone: '(11) 3088-4520',
  whatsappNumber: '5511930884520',
  email: 'contato@coffe.com.br',
};
