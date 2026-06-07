export interface ScentNote {
  name: string;
  category: 'top' | 'heart' | 'base';
  description: string;
  intensity: number; // 0 to 10
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  description: string;
  image: string;
  scentProfile: {
    tags: string[];
    top: string[];
    heart: string[];
    base: string[];
  };
  type: 'cologne' | 'diffuser' | 'custom';
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

export interface ActiveSchedule {
  id: string;
  name: string;
  startTime: string; // "HH:MM"
  endTime: string;
  intensity: number; // 1-100
  enabled: boolean;
}

export interface DiffuserState {
  powered: boolean;
  intensity: number; // 1-100
  activeCartridge: string; // Product id
  schedules: ActiveSchedule[];
  paired: boolean;
}
