export type ProductCategory = 'Pães' | 'Bolos' | 'Doces' | 'Salgados';

export interface FeaturedProduct {
  id: string;
  name: string;
  category: ProductCategory;
  portion: string;
  price: number;
  description: string;
  image: string;
  imageAlt: string;
  batchNote: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: ProductCategory;
  unitLabel: string;
  price: number;
  description: string;
  highlight?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  unitLabel: string;
  quantity: number;
}

export interface MetricStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface CraftPillar {
  number: string;
  title: string;
  description: string;
}

export interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  subject: 'Pedido do dia' | 'Encomenda para evento' | 'Dúvida sobre cardápio';
  message: string;
}
