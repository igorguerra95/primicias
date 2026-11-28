import heroFornoImg from '../assets/images/hero_forno_paes_1795882429519.jpg';
import paesArtesanaisImg from '../assets/images/produto_paes_artesanais_1795882429447.jpg';
import bolosCaseirosImg from '../assets/images/produto_bolos_caseiros_1795882429546.jpg';
import docesFinosImg from '../assets/images/produto_doces_finos_1795882430931.jpg';
import salgadosFornoImg from '../assets/images/produto_salgados_forno_1795882431324.jpg';
import sobreTradicaoImg from '../assets/images/sobre_tradicao_padaria_1795882431578.jpg';

import type { CraftPillar, FeaturedProduct, MenuItem, MetricStat } from '../types';

export const BAKERY_IMAGES = {
  heroForno: heroFornoImg,
  sobreTradicao: sobreTradicaoImg,
};

export const HERO_METRICS: MetricStat[] = [
  {
    id: 'fermentacao',
    value: 48,
    suffix: ' h',
    label: 'Fermentação natural',
    detail: 'Descanso lento em massa madre para casca crocante e digestão leve',
  },
  {
    id: 'fornadas',
    value: 6,
    suffix: 'x',
    label: 'Fornadas ao dia',
    detail: 'Pães, bolos e salgados repostos quentes ao longo de todo o expediente',
  },
  {
    id: 'manteiga',
    value: 100,
    suffix: '%',
    label: 'Manteiga pura de leite',
    detail: 'Sem pré-misturas industriais, sem conservantes e sem gordura vegetal',
  },
  {
    id: 'receitas',
    value: 12,
    suffix: '',
    label: 'Clássicos na vitrine',
    detail: 'Seleção diária disponível também para encomendas personalizadas',
  },
];

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: 'pao-italiano-rustico',
    name: 'Trio de Pães de Fermentação Natural',
    category: 'Pães',
    portion: '650 g por peça',
    price: 34.9,
    description:
      'Pão italiano rústico de casca caramelizada, brioche trançado na manteiga e baguete tradicional assada em pedra refratária.',
    image: paesArtesanaisImg,
    imageAlt: 'Pão italiano rústico, brioche trançado e baguete artesanal sobre tábua de madeira',
    batchNote: 'Fornada contínua',
  },
  {
    id: 'bolo-fuba-goiabada',
    name: 'Bolos Caseiros de Vó',
    category: 'Bolos',
    portion: 'Forma 22 cm · 1,1 kg',
    price: 58.0,
    description:
      'Massa úmida de fubá cremoso com calda de goiabada cascão derretida ou chocolate meio amargo com brigadeiro artesanal.',
    image: bolosCaseirosImg,
    imageAlt: 'Bolo caseiro de fubá com calda de goiabada e bolo de chocolate com brigadeiro em boleiras de cerâmica',
    batchNote: 'Sob encomenda ou balcão',
  },
  {
    id: 'doces-folhados-sonho',
    name: 'Seleção de Confeitaria e Folhados',
    category: 'Doces',
    portion: 'Unidades individuais',
    price: 16.5,
    description:
      'Croissant de 27 camadas folhadas, pastel de nata com baunilha caramelizada e sonho fofo recheado com creme de confeiteiro.',
    image: docesFinosImg,
    imageAlt: 'Croissant dourado, pastéis de nata e sonho com creme de baunilha sobre travertino',
    batchNote: 'Confeitaria da manhã',
  },
  {
    id: 'salgados-assados-forno',
    name: 'Salgados Assados da Casa',
    category: 'Salgados',
    portion: 'Porção ou cento',
    price: 14.9,
    description:
      'Pão de queijo com queijo Canastra curado, empadinha amanteigada de frango desfiado e croissant salgado gratinado.',
    image: salgadosFornoImg,
    imageAlt: 'Pães de queijo dourados, empadinhas amanteigadas e croissants salgados em travessa rústica',
    batchNote: 'Saem quentes de hora em hora',
  },
];

export const DIGITAL_MENU_ITEMS: MenuItem[] = [
  // Pães
  {
    id: 'menu-sourdough-campanha',
    name: 'Pão Rústico de Campanha (Levain)',
    category: 'Pães',
    unitLabel: 'Unidade 650 g',
    price: 34.9,
    description: 'Fermentação de 48 horas, farinha francesa tipo 65, casca firme e miolo alveolado.',
    highlight: 'Mais pedido',
  },
  {
    id: 'menu-brioche-trancado',
    name: 'Brioche Trançado na Manteiga',
    category: 'Pães',
    unitLabel: 'Unidade 450 g',
    price: 32.0,
    description: 'Massa rica em gemas caipiras e manteiga extra, textura que desfia em fios dourados.',
  },
  {
    id: 'menu-baguete-tradicao',
    name: 'Baguete Francesa Tradicional',
    category: 'Pães',
    unitLabel: 'Unidade 320 g',
    price: 15.5,
    description: 'Crocância prolongada e aroma de trigo tostado, perfeita para antepastos e cafés.',
  },

  // Bolos
  {
    id: 'menu-bolo-fuba-goiabada',
    name: 'Bolo de Fubá Cremoso com Goiabada',
    category: 'Bolos',
    unitLabel: 'Forma inteira 1,1 kg',
    price: 58.0,
    description: 'Fubá mimoso cozido com leite fresco e cobertura generosa de goiabada cascão.',
    highlight: 'Receita da casa',
  },
  {
    id: 'menu-bolo-chocolate-belga',
    name: 'Bolo Caseiro de Chocolate e Brigadeiro',
    category: 'Bolos',
    unitLabel: 'Forma inteira 1,2 kg',
    price: 68.0,
    description: 'Massa de cacau 50% bem úmida com recheio e cobertura de brigadeiro de panela.',
  },
  {
    id: 'menu-bolo-laranja-mel',
    name: 'Bolo de Laranja Pera com Calda Cítrica',
    category: 'Bolos',
    unitLabel: 'Forma inteira 950 g',
    price: 49.0,
    description: 'Raspas frescas da fruta na massa e calda leve açucarada que mantém a maciez.',
  },

  // Doces
  {
    id: 'menu-sonho-baunilha',
    name: 'Sonho Artesanal de Baunilha',
    category: 'Doces',
    unitLabel: 'Unidade 140 g',
    price: 16.5,
    description: 'Massa leve frita em temperatura controlada com creme pâtissier de fava de baunilha.',
    highlight: 'Fornada da tarde',
  },
  {
    id: 'menu-pastel-nata',
    name: 'Pastel de Nata Caramelizado',
    category: 'Doces',
    unitLabel: 'Unidade 85 g',
    price: 13.5,
    description: 'Folhado estaladiço assado em alta temperatura com creme suave e toque de canela.',
  },
  {
    id: 'menu-croissant-manteiga',
    name: 'Croissant Francês Clássico',
    category: 'Doces',
    unitLabel: 'Unidade 110 g',
    price: 17.0,
    description: 'Laminação lenta de três dias com manteiga de primeira qualidade e alveolado leve.',
  },

  // Salgados
  {
    id: 'menu-pao-queijo-canastra',
    name: 'Pão de Queijo da Serra da Canastra',
    category: 'Salgados',
    unitLabel: 'Porção com 6 un.',
    price: 24.0,
    description: 'Polvilho artesanal escaldado e queijo meia cura ralado na hora.',
    highlight: 'Sem glúten',
  },
  {
    id: 'menu-empada-frango',
    name: 'Empadinha Amanteigada de Frango',
    category: 'Salgados',
    unitLabel: 'Unidade 120 g',
    price: 14.9,
    description: 'Massa podre que derrete na boca recheada com frango temperado e requeijão cremoso.',
  },
  {
    id: 'menu-croissant-recheado',
    name: 'Croissant Salgado Queijo e Presunto',
    category: 'Salgados',
    unitLabel: 'Unidade 150 g',
    price: 21.0,
    description: 'Folhado recheado com presunto cozido artesanal e queijo prato gratinado.',
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    number: '01',
    title: 'Fermento vivo cultivado diariamente',
    description:
      'Nossa massa madre recebe farinha e água pura todos os dias na mesma bancada. O descanso de 48 horas em câmara fria garante sabor complexo e digestão leve.',
  },
  {
    number: '02',
    title: 'Ingredientes de cozinha honesta',
    description:
      'Trabalhamos com manteiga de leite, ovos frescos, polvilho artesanal e frutas inteiras. Nenhum pão leva melhorador químico ou essência artificial.',
  },
  {
    number: '03',
    title: 'Encomendas para mesas e celebrações',
    description:
      'Montamos caixas de café da manhã, kits de coffee break corporativo e tábuas de pães, bolos inteiros e centos de salgados assados sob medida.',
  },
];

export const CATEGORIES: Array<'Todos' | 'Pães' | 'Bolos' | 'Doces' | 'Salgados'> = [
  'Todos',
  'Pães',
  'Bolos',
  'Doces',
  'Salgados',
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
