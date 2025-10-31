export interface ISlot {
  _id: string; 
  time: string;
  spotsAvailable: number;
  
  totalSpots: number;
  price: number;
}

export interface IAvailableDate {
  _id: string; 
  date: string;
  slots: ISlot[];
}

export interface IExperience {
  _id: string;
  title: string;
  description: string;
  longDescription?: string; 
  location: string;
  category: string;
  rating: number;
  reviewCount: number;
  duration: string;
  image: string; 
  images: string[];
  highlights: string[];
  included: string[];
  notIncluded: string[];
  basePrice: number;
  availableDates: IAvailableDate[];
  createdAt: Date;
  updatedAt: Date;
}