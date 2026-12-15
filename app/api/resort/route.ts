import { NextResponse } from 'next/server';
import { readStore, writeStore, type ResortStore } from '../../../lib/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const store = await readStore();
  return NextResponse.json(store);
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as Partial<ResortStore>;
    const current = await readStore();
    const updated: ResortStore = {
      settings: body.settings ? { ...current.settings, ...body.settings } : current.settings,
      stays: Array.isArray(body.stays) ? body.stays : current.stays,
      experiences: Array.isArray(body.experiences) ? body.experiences : current.experiences,
      gallery: Array.isArray(body.gallery) ? body.gallery : current.gallery,
      reservations: Array.isArray(body.reservations) ? body.reservations : current.reservations,
    };
    await writeStore(updated);
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update resort data' },
      { status: 400 }
    );
  }
}
