
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface Differential {
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  problem: string;
  solution: string;
  result: string;
  gallery: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  image: string;
}
