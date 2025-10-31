import { PROMO_CODES } from '../constants';

export function calculatePrice(
  basePrice: number,
  numberOfGuests: number,
  promoCode?: string
): {
  subtotal: number;
  discount: number;
  total: number;
} {
  const subtotal = basePrice * numberOfGuests;
  let discount = 0;

  if (promoCode && PROMO_CODES[promoCode.toUpperCase()]) {
    const promo = PROMO_CODES[promoCode.toUpperCase()];
    
    if (promo.isActive) {
      if (promo.discountType === 'percentage') {
        discount = (subtotal * promo.discountValue) / 100;
      } else {
        discount = promo.discountValue;
      }
    }
  }

  const total = subtotal - discount;

  return {
    subtotal,
    discount,
    total: Math.max(total, 0), // Ensure total is not negative
  };
}

export function generateBookingReference(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `BK${timestamp}${randomStr}`;
}