import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');
    const userId = searchParams.get('userId');
    const skip = parseInt(searchParams.get('skip') || '0');
    const take = parseInt(searchParams.get('take') || '10');

    const where: any = {};
    if (sessionId) where.sessionId = sessionId;
    if (userId) where.userId = userId;

    const applications = await prisma.munApplication.findMany({
      where,
      skip,
      take,
      include: {
        user: { select: { id: true, name: true, email: true } },
        session: { select: { id: true, title: true } },
        committee: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.munApplication.count({ where });

    return NextResponse.json({
      applications,
      total,
      skip,
      take,
    });
  } catch (error) {
    console.error('Error fetching MUN applications:', error);
    return NextResponse.json({ error: 'Failed to fetch MUN applications' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();

    // Check if user already applied to this session
    const existing = await prisma.munApplication.findFirst({
      where: {
        userId: (session.user as any).id,
        sessionId: data.sessionId,
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: 'You have already applied to this session' },
        { status: 400 }
      );
    }

    const application = await prisma.munApplication.create({
      data: {
        userId: (session.user as any).id,
        sessionId: data.sessionId,
        committeeId: data.committeeId,
        experience: data.experience,
        motivation: data.motivation,
        status: 'PENDING',
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        session: true,
      },
    });

    return NextResponse.json(application, { status: 201 });
  } catch (error: any) {
    console.error('Error creating MUN application:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create MUN application' },
      { status: 400 }
    );
  }
}
