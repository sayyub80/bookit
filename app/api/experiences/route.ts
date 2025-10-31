import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Experience from '@/lib/models/Experience';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    let query = {};
    if (category && category !== 'all') {
      query = { category };
    }

    const experiences = await Experience.find(query).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: experiences,
      count: experiences.length,
    });
  } catch (error: any) {
    console.error('Error fetching experiences:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch experiences',
        message: error.message,
      },
      { status: 500 }
    );
  }
}