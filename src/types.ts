export interface Service {
  id: number;
  title: string;
  description: string;
  includes: string[];
  icon: string;
}

export interface Demo {
  id: number;
  title: string;
  image: string;
}

export interface Review {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}
