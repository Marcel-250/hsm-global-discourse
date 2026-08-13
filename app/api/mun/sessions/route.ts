import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const skip = parseInt(searchParams.get('skip') || '0');
    const take = parseInt(searchParams.get('take') || '10');

    const sessions = await prisma.munSession.findMany({
      skip,
      take,
      include: {
        committees: true,
        applications: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.munSession.count();

    return NextResponse.json({
      sessions,
      total,
      skip,
      take,
    });
  } catch (error) {
    console.error('Error fetching MUN sessions:', error);
    return NextResponse.json({ error: 'Failed to fetch MUN sessions' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();

    const munSession = await prisma.munSession.create({
      data: {
        title: data.title,
        description: data.description,
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate),
        registrationDeadline: new Date(data.registrationDeadline),
        maxParticipants: data.maxParticipants || 500,
      },
    });

    return NextResponse.json(munSession, { status: 201 });
  } catch (error: any) {
    console.error('Error creating MUN session:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create MUN session' },
      { status: 400 }
    );
  }
}
