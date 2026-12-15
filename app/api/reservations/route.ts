import { NextResponse } from 'next/server';
import {
  readStore,
  writeStore,
  estimateReservationTotal,
  type ReservationItem,
  type ReservationStatus,
} from '../../../lib/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const store = await readStore();
  return NextResponse.json(store.reservations);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const store = await readStore();

    const guestName = String(body.guestName || '').trim();
    const mobile = String(body.mobile || '').trim();
    const stayName = String(body.stayName || store.stays[0]?.name || 'Eagle Eye Nest').trim();
    const checkIn = String(body.checkIn || '').trim();
    const checkOut = String(body.checkOut || '').trim();
    const guests = String(body.guests || '2 Adults').trim();
    const notes = String(body.notes || '').trim();
    const status = (body.status as ReservationStatus) || 'pending';

    if (!guestName || !mobile || !checkIn || !checkOut) {
      return NextResponse.json(
        { error: 'Guest name, mobile, check-in, and check-out are required.' },
        { status: 400 }
      );
    }

    const num = Math.floor(100 + Math.random() * 900);
    const newReservation: ReservationItem = {
      id: `RES-${new Date().getFullYear()}-${num}`,
      guestName,
      mobile,
      stayName,
      checkIn,
      checkOut,
      guests,
      notes,
      status,
      estimatedTotal: estimateReservationTotal(store.stays, stayName, checkIn, checkOut),
      createdAt: new Date().toISOString(),
    };

    store.reservations = [newReservation, ...store.reservations];
    await writeStore(store);

    return NextResponse.json(newReservation, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to create reservation' },
      { status: 400 }
    );
  }
}
