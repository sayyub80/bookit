import mongoose, { Schema, Model } from 'mongoose';
import { IBooking } from '@/types/booking'; 

const BookingSchema = new Schema<IBooking>(
  {
    experienceId: { type: String, required: true, ref: 'Experience' },
    experienceTitle: { type: String, required: true },
    selectedDate: { type: String, required: true },
    selectedSlot: { type: String, required: true },
    numberOfGuests: { type: Number, required: true, min: 1 },
    userDetails: {
      fullName: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: false }, 
      specialRequests: { type: String },
    },
    pricing: {
      basePrice: { type: Number, required: true },
      numberOfGuests: { type: Number, required: true },
      subtotal: { type: Number, required: true },
      promoCode: { type: String },
      discount: { type: Number, default: 0 },
      total: { type: Number, required: true },
      taxes: { type: Number, default: 0 },
    },
    bookingStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'confirmed',
    },
    bookingReference: { type: String, required: true, unique: true },
  },
  {
    timestamps: true,
  }
);

const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;