import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');
    const skip = parseInt(searchParams.get('skip') || '0');
    const take = parseInt(searchParams.get('take') || '10');

    const where: any = {};
    if (userId) where.userId = userId;
    if (status) where.status = status;

    const submissions = await prisma.submission.findMany({
      where,
      skip,
      take,
      include: {
        user: { select: { id: true, name: true, email: true } },
        assignment: true,
        feedback: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    const total = await prisma.submission.count({ where });

    return NextResponse.json({
      submissions,
      total,
      skip,
      take,
    });
  } catch (error) {
    console.error('Error fetching submissions:', error);
    return NextResponse.json({ error: 'Failed to fetch submissions' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();

    const submission = await prisma.submission.create({
      data: {
        assignmentId: data.assignmentId,
        userId: (session.user as any).id,
        title: data.title,
        content: data.content,
        fileUrl: data.fileUrl,
        status: 'SUBMITTED',
        submittedAt: new Date(),
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        assignment: true,
      },
    });

    return NextResponse.json(submission, { status: 201 });
  } catch (error: any) {
    console.error('Error creating submission:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create submission' },
      { status: 400 }
    );
  }
}
