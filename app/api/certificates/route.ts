import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const skip = parseInt(searchParams.get('skip') || '0');
    const take = parseInt(searchParams.get('take') || '10');

    const where: any = {};
    if (userId) where.recipientId = userId;

    const certificates = await prisma.certificate.findMany({
      where,
      skip,
      take,
      include: {
        recipient: { select: { id: true, name: true, email: true } },
        submission: true,
      },
      orderBy: { issuedAt: 'desc' },
    });

    const total = await prisma.certificate.count({ where });

    return NextResponse.json({
      certificates,
      total,
      skip,
      take,
    });
  } catch (error) {
    console.error('Error fetching certificates:', error);
    return NextResponse.json({ error: 'Failed to fetch certificates' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();

    const certificate = await prisma.certificate.create({
      data: {
        recipientId: data.recipientId,
        submissionId: data.submissionId || null,
        program: data.program,
        title: data.title || 'Certificate of Completion',
        qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=cert_${data.recipientId}_${Date.now()}`,
        issuedAt: new Date(),
      },
      include: {
        recipient: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json(certificate, { status: 201 });
  } catch (error: any) {
    console.error('Error creating certificate:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create certificate' },
      { status: 400 }
    );
  }
}
