import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Booking from '@/lib/models/Booking';
import Experience from '@/lib/models/Experience';
import { generateBookingReference } from '@/lib/utils/priceCalculator';
import { z } from 'zod';
import mongoose from 'mongoose';

// Zod schema for validating the incoming booking request
const bookingSchema = z.object({
  experienceId: z.string().min(1, 'Experience ID is required'),
  experienceTitle: z.string().min(1, 'Experience title is required'),
  selectedDate: z.string().min(1, 'Date is required'),
  selectedSlotTime: z.string().min(1, 'Slot time is required'),
  selectedSlotId: z.string().min(1, 'Slot ID is required'),
  numberOfGuests: z.number().min(1, 'At least 1 guest required'),
  userDetails: z.object({
    fullName: z.string().min(2, 'Full name is required'),
    email: z.string().email('Valid email is required'),
    phone: z.string().optional(), // <-- THIS MUST MATCH THE MODEL
  }),
  pricing: z.object({
    basePrice: z.number().min(0),
    numberOfGuests: z.number().min(1),
    subtotal: z.number().min(0),
    taxes: z.number().min(0).optional(),
    discount: z.number().min(0).default(0),
    total: z.number().min(0),
  }),
  promoCode: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    // 1. Validate input against Zod schema
    const validatedData = bookingSchema.parse(body);
    const {
      experienceId,
      selectedDate,
      selectedSlotId,
      numberOfGuests,
      userDetails,
    } = validatedData;

    // 2. Check for existing booking
    const existingBooking = await Booking.findOne({
      experienceId: experienceId,
      'userDetails.email': userDetails.email,
      selectedDate: selectedDate,
      selectedSlot: validatedData.selectedSlotTime,
      bookingStatus: { $ne: 'cancelled' },
    });

    if (existingBooking) {
      return NextResponse.json(
        {
          success: false,
          error: 'You already have a booking for this time slot.',
        },
        { status: 400 }
      );
    }

    // 3. Atomic update to decrement spots
    const updatedExperience = await Experience.findOneAndUpdate(
      {
        _id: experienceId,
        'availableDates.date': selectedDate,
        'availableDates.slots._id': new mongoose.Types.ObjectId(selectedSlotId),
        'availableDates.slots.spotsAvailable': { $gte: numberOfGuests },
      },
      {
        $inc: {
          'availableDates.$[dateElem].slots.$[slotElem].spotsAvailable': -numberOfGuests,
        },
      },
      {
        arrayFilters: [
          { 'dateElem.date': selectedDate },
          { 'slotElem._id': new mongoose.Types.ObjectId(selectedSlotId) },
        ],
        new: true,
      }
    );

    if (!updatedExperience) {
      return NextResponse.json(
        {
          success: false,
          error:
            'This slot is no longer available or does not have enough spots.',
        },
        { status: 400 }
      );
    }

    // 5. Create the booking document
    const bookingReference = generateBookingReference();
    const booking = await Booking.create({
      ...validatedData,
      selectedSlot: validatedData.selectedSlotTime,
      bookingReference,
      bookingStatus: 'confirmed',
    });

    return NextResponse.json(
      {
        success: true,
        data: booking,
        message: 'Booking created successfully',
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating booking:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation error',
          details: error.errors,
        },
        { status: 400 }
      );
    }
    
    if (error.name === 'ValidationError') {
       return NextResponse.json(
        {
          success: false,
          error: `Booking validation failed: ${error.message}`,
          details: error.message,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create booking',
        message: error.message,
      },
      { status: 500 }
    );
  }
}