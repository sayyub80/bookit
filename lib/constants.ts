import { IPromoCode } from '@/types/booking';

export const PROMO_CODES: Record<string, IPromoCode> = {
  SAVE10: {
    code: 'SAVE10',
    discountType: 'percentage',
    discountValue: 10,
    isActive: true,
  },
  FLAT100: {
    code: 'FLAT100',
    discountType: 'fixed',
    discountValue: 100,
    isActive: true,
  },
  WELCOME20: {
    code: 'WELCOME20',
    discountType: 'percentage',
    discountValue: 20,
    isActive: true,
  },
};

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
} as const;