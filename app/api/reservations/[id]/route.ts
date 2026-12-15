import { NextResponse } from 'next/server';
import { readStore, writeStore, estimateReservationTotal, type ReservationStatus } from '../../../../lib/store';

export const dynamic = 'force-dynamic';

export async function PATCH(
  request: Request,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;
    const body = await request.json();
    const store = await readStore();
    const index = store.reservations.findIndex((r) => r.id === id);

    if (index === -1) {
      return NextResponse.json({ error: 'Reservation not found' }, { status: 404 });
    }

    const current = store.reservations[index];
    const nextStay = body.stayName !== undefined ? String(body.stayName) : current.stayName;
    const nextCheckIn = body.checkIn !== undefined ? String(body.checkIn) : current.checkIn;
    const nextCheckOut = body.checkOut !== undefined ? String(body.checkOut) : current.checkOut;

    const updated = {
      ...current,
      guestName: body.guestName !== undefined ? String(body.guestName) : current.guestName,
      mobile: body.mobile !== undefined ? String(body.mobile) : current.mobile,
      stayName: nextStay,
      checkIn: nextCheckIn,
      checkOut: nextCheckOut,
      guests: body.guests !== undefined ? String(body.guests) : current.guests,
      notes: body.notes !== undefined ? String(body.notes) : current.notes,
      status: (body.status as ReservationStatus) || current.status,
      estimatedTotal: estimateReservationTotal(store.stays, nextStay, nextCheckIn, nextCheckOut),
    };

    store.reservations[index] = updated;
    await writeStore(store);
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update reservation' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: { id: string } }
) {
  const { id } = context.params;
  const store = await readStore();
  const prevLen = store.reservations.length;
  store.reservations = store.reservations.filter((r) => r.id !== id);

  if (store.reservations.length === prevLen) {
    return NextResponse.json({ error: 'Reservation not found' }, { status: 404 });
  }

  await writeStore(store);
  return NextResponse.json({ deleted: id });
}
