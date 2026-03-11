export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'Saree' | 'Readymade';
  subCategory: string;
  moq: number;
  description: string;
  isNew: boolean;
}

export interface Category {
  id: string;
  name: string;
  parent: 'Saree' | 'Readymade';
  image: string;
}

export interface SiteConfig {
  logo: string;
  banners: string[];
  midBanner: string;
  sareeImage: string;
  readymadeImage: string;
  whatsapp: string;
  email: string;
  address: string;
}

export const INITIAL_CONFIG: SiteConfig = {
  logo: "https://api.dicebear.com/7.x/initials/svg?seed=JL&backgroundColor=800000",
  banners: [
    "https://images.pexels.com/photos/6069565/pexels-photo-6069565.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/8750030/pexels-photo-8750030.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.pexels.com/photos/27575174/pexels-photo-27575174.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  ],
  midBanner: "https://images.pexels.com/photos/2103942/pexels-photo-2103942.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  sareeImage: "https://images.pexels.com/photos/8750030/pexels-photo-8750030.jpeg",
  readymadeImage: "https://images.pexels.com/photos/35820445/pexels-photo-35820445.jpeg",
  whatsapp: "+919771827986",
  email: "jharikalooks@gmail.com",
  address: "Ormanjhi, Ranchi, Jharkhand - 835219"
};

export const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Silk', parent: 'Saree', image: 'https://images.pexels.com/photos/27575174/pexels-photo-27575174.jpeg' },
  { id: '2', name: 'Chiffon', parent: 'Saree', image: 'https://images.pexels.com/photos/2103942/pexels-photo-2103942.jpeg' },
  { id: '3', name: 'Georgette', parent: 'Saree', image: 'https://images.pexels.com/photos/8750030/pexels-photo-8750030.jpeg' },
  { id: '4', name: 'Kurti', parent: 'Readymade', image: 'https://images.pexels.com/photos/13454130/pexels-photo-13454130.jpeg' },
  { id: '5', name: 'Lehenga', parent: 'Readymade', image: 'https://images.pexels.com/photos/35820445/pexels-photo-35820445.jpeg' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Royal Banarasi Silk Saree',
    price: 1250,
    image: 'https://images.pexels.com/photos/27575174/pexels-photo-27575174.jpeg',
    category: 'Saree',
    subCategory: 'Silk',
    moq: 10,
    description: 'Beautiful traditional silk saree with heavy zari work.',
    isNew: true
  },
  {
    id: 'p2',
    name: 'Cotton Floral Kurti',
    price: 450,
    image: 'https://images.pexels.com/photos/13454130/pexels-photo-13454130.jpeg',
    category: 'Readymade',
    subCategory: 'Kurti',
    moq: 20,
    description: 'Comfortable daily wear cotton kurti.',
    isNew: true
  }
];
