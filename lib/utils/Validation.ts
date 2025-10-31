import { z } from 'zod';

export const bookingSchema = z.object({
  experienceId: z.string().min(1, 'Experience ID is required'),
  experienceTitle: z.string().min(1, 'Experience title is required'),
  selectedDate: z.string().min(1, 'Date is required'),
  selectedSlot: z.string().min(1, 'Slot is required'),
  numberOfGuests: z.number().min(1, 'At least 1 guest required'),
  userDetails: z.object({
    fullName: z.string().min(2, 'Full name is required'),
    email: z.string().email('Valid email is required'),
    phone: z.string().min(10, 'Valid phone number is required'),
    specialRequests: z.string().optional(),
  }),
  pricing: z.object({
    basePrice: z.number().min(0),
    numberOfGuests: z.number().min(1),
    subtotal: z.number().min(0),
    promoCode: z.string().optional(),
    discount: z.number().min(0).default(0),
    total: z.number().min(0),
  }),
});

export type BookingInput = z.infer<typeof bookingSchema>;