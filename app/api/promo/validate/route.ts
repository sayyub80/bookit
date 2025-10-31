import { NextRequest, NextResponse } from 'next/server';
import { PROMO_CODES } from '@/lib/constants';
import { calculatePrice } from '@/lib/utils/priceCalculator';
import { z } from 'zod';

const promoSchema = z.object({
  promoCode: z.string().optional(),
  basePrice: z.number().min(0),
  numberOfGuests: z.number().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = promoSchema.parse(body);
    const { promoCode, basePrice, numberOfGuests } = validatedData;
    
    // If no promo code is provided, just return the base price
    if (!promoCode) {
       const pricing = calculatePrice(basePrice, numberOfGuests);
       return NextResponse.json({
        success: true,
        data: {
          pricing,
        },
        message: 'No promo code applied.',
      });
    }

    const promo = PROMO_CODES[promoCode.toUpperCase()];

    if (!promo) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid promo code',
        },
        { status: 404 }
      );
    }

    if (!promo.isActive) {
      return NextResponse.json(
        {
          success: false,
          error: 'Promo code is no longer active',
        },
        { status: 400 }
      );
    }

    const pricing = calculatePrice(basePrice, numberOfGuests, promoCode);

    return NextResponse.json({
      success: true,
      data: {
        promoCode: promo.code,
        discountType: promo.discountType,
        discountValue: promo.discountValue,
        pricing,
      },
      message: 'Promo code applied successfully',
    });
  } catch (error: any) {
    console.error('Error validating promo code:', error);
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
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to validate promo code',
        message: error.message,
      },
      { status: 500 }
    );
  }
}