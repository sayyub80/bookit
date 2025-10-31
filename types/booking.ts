export interface IBooking {
  _id?: string;
  experienceId: string;
  experienceTitle: string;
  selectedDate: string;
  selectedSlot: string;
  numberOfGuests: number;
  userDetails: {
    fullName: string;
    email: string;
    phone?: string; 
    specialRequests?: string;
  };
  pricing: {
    basePrice: number;
    numberOfGuests: number;
    subtotal: number;
    promoCode?: string;
    discount: number;
    total: number;
    taxes?: number; 
  };
  bookingStatus: 'pending' | 'confirmed' | 'cancelled';
  bookingReference: string;
  createdAt: Date;
}

export interface IPromoCode {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  isActive: boolean;
}