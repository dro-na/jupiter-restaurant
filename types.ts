
export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image?: string;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export interface Review {
  author: string;
  rating: number;
  content: string;
  date: string;
}
