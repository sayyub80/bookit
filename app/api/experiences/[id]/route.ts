import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Experience from '@/lib/models/Experience';
import mongoose from 'mongoose';

export async function GET(
  request: NextRequest,
  props: { params: Promise<{ id: string }> } 
) {
  try {
    await connectDB();


    const { id } = await props.params;
    
    // Validate MongoDB ObjectId
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid experience ID',
        },
        { status: 400 }
      );
    }

    const experience = await Experience.findById(id);

    if (!experience) {
      return NextResponse.json(
        {
          success: false,
          error: 'Experience not found',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: experience,
    });
  } catch (error: any) {
    console.error('Error fetching experience:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch experience',
        message: error.message,
      },
      { status: 500 }
    );
  }
}