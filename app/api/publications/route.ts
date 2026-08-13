import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { publicationSchema } from '@/lib/validations';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const category = searchParams.get('category');
    const skip = parseInt(searchParams.get('skip') || '0');
    const take = parseInt(searchParams.get('take') || '10');

    const where: any = {};
    if (status) where.status = status;
    if (category) where.category = category;

    const publications = await prisma.publication.findMany({
      where,
      skip,
      take,
      include: { author: { select: { id: true, name: true, email: true } } },
      orderBy: { publishedAt: 'desc' },
    });

    const total = await prisma.publication.count({ where });

    return NextResponse.json({
      publications,
      total,
      skip,
      take,
    });
  } catch (error) {
    console.error('Error fetching publications:', error);
    return NextResponse.json({ error: 'Failed to fetch publications' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    const validated = publicationSchema.parse(data);

    const publication = await prisma.publication.create({
      data: {
        ...validated,
        authorId: (session.user as any).id,
        slug: validated.title.toLowerCase().replace(/\s+/g, '-'),
      },
      include: { author: { select: { id: true, name: true, email: true } } },
    });

    return NextResponse.json(publication, { status: 201 });
  } catch (error: any) {
    console.error('Error creating publication:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create publication' },
      { status: 400 }
    );
  }
}
