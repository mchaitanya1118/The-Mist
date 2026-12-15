'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  BedIcon,
  CalendarIcon,
  GuestsIcon,
  ChevronDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from './Icons';

interface BookingBarProps {
  checkIn: string;
  checkOut: string;
  guests: string;
  minDate: string;
  onCheckInChange: (value: string) => void;
  onCheckOutChange: (value: string) => void;
  onGuestsChange: (value: string) => void;
  onCheckAvailability: () => void;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function toISO(year: number, month: number, day: number) {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function parseISO(value: string): Date | null {
  if (!value) return null;
  const [y, m, d] = value.split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

function formatDateLabel(value: string) {
  const dt = parseISO(value);
  if (!dt) return 'Select Date';
  return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

function getNightCount(checkIn: string, checkOut: string) {
  const d1 = parseISO(checkIn);
  const d2 = parseISO(checkOut);
  if (!d1 || !d2) return 0;
  const diff = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export function BookingBar({
  checkIn,
  checkOut,
  guests,
  minDate,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
  onCheckAvailability,
}: BookingBarProps) {
  const [activePopover, setActivePopover] = useState<'checkin' | 'checkout' | 'guests' | null>(null);

  const initialDate = parseISO(checkIn) || parseISO(minDate) || new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setActivePopover(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePopover(null);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const updateGuestsLabel = (nextAdults: number, nextChildren: number) => {
    const aLabel = `${nextAdults} ${nextAdults === 1 ? 'Adult' : 'Adults'}`;
    if (nextChildren === 0) {
      onGuestsChange(aLabel);
    } else {
      const cLabel = `${nextChildren} ${nextChildren === 1 ? 'Child' : 'Children'}`;
      onGuestsChange(`${aLabel}, ${cLabel}`);
    }
  };

  const openCalendar = (mode: 'checkin' | 'checkout') => {
    if (activePopover === mode) {
      setActivePopover(null);
      return;
    }
    const focusDt =
      (mode === 'checkout' ? parseISO(checkOut) || parseISO(checkIn) : parseISO(checkIn)) ||
      parseISO(minDate) ||
      new Date();
    setViewYear(focusDt.getFullYear());
    setViewMonth(focusDt.getMonth());
    setActivePopover(mode);
  };

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const calendarCells: (number | null)[] = [
    ...Array(firstDayOfMonth).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const handleSelectDay = (day: number) => {
    const iso = toISO(viewYear, viewMonth, day);
    if (activePopover === 'checkin') {
      onCheckInChange(iso);
      setActivePopover('checkout');
    } else if (activePopover === 'checkout') {
      if (checkIn && iso <= checkIn) {
        onCheckInChange(iso);
      } else {
        onCheckOutChange(iso);
        setActivePopover(null);
      }
    }
  };

  const nights = getNightCount(checkIn, checkOut);
  const minDt = parseISO(minDate);
  const canGoPrev =
    !minDt || viewYear > minDt.getFullYear() || (viewYear === minDt.getFullYear() && viewMonth > minDt.getMonth());

  return (
    <div className="booking-bar" ref={barRef} role="region" aria-label="Quick availability search">
      {/* Check In Trigger */}
      <button
        type="button"
        className={`booking-bar__field ${activePopover === 'checkin' ? 'booking-bar__field--active' : ''}`}
        onClick={() => openCalendar('checkin')}
        aria-expanded={activePopover === 'checkin'}
      >
        <span className="booking-bar__icon">
          <BedIcon />
        </span>
        <span className="booking-bar__text">
          <span className="booking-bar__label">Check In</span>
          <span className="booking-bar__value">
            {formatDateLabel(checkIn)} <ChevronDownIcon size={11} />
          </span>
        </span>
      </button>

      <span className="booking-bar__sep" aria-hidden="true" />

      {/* Check Out Trigger */}
      <button
        type="button"
        className={`booking-bar__field ${activePopover === 'checkout' ? 'booking-bar__field--active' : ''}`}
        onClick={() => openCalendar('checkout')}
        aria-expanded={activePopover === 'checkout'}
      >
        <span className="booking-bar__icon">
          <CalendarIcon />
        </span>
        <span className="booking-bar__text">
          <span className="booking-bar__label">Check Out</span>
          <span className="booking-bar__value">
            {formatDateLabel(checkOut)} <ChevronDownIcon size={11} />
          </span>
        </span>
      </button>

      <span className="booking-bar__sep" aria-hidden="true" />

      {/* Guests Trigger */}
      <button
        type="button"
        className={`booking-bar__field ${activePopover === 'guests' ? 'booking-bar__field--active' : ''}`}
        onClick={() => setActivePopover(activePopover === 'guests' ? null : 'guests')}
        aria-expanded={activePopover === 'guests'}
      >
        <span className="booking-bar__icon">
          <GuestsIcon />
        </span>
        <span className="booking-bar__text">
          <span className="booking-bar__label">Guests</span>
          <span className="booking-bar__value">
            {guests} <ChevronDownIcon size={11} />
          </span>
        </span>
      </button>

      <button
        type="button"
        className="btn-gold btn-gold--bar"
        onClick={() => {
          setActivePopover(null);
          onCheckAvailability();
        }}
      >
        Check Availability <ArrowRightIcon size={14} />
      </button>

      {/* Luxury Custom Date Picker Popover (opens upward cleanly over Hero) */}
      {(activePopover === 'checkin' || activePopover === 'checkout') && (
        <div
          className={`datepicker-popover ${
            activePopover === 'checkout' ? 'datepicker-popover--checkout' : ''
          }`}
          role="dialog"
          aria-label={activePopover === 'checkin' ? 'Select Check-in Date' : 'Select Check-out Date'}
        >
          <div className="datepicker__top">
            <span className="datepicker__step">
              {activePopover === 'checkin' ? 'Select Check-In' : 'Select Check-Out'}
            </span>
            {nights > 0 && <span className="datepicker__nights">{nights} {nights === 1 ? 'Night' : 'Nights'}</span>}
          </div>

          <div className="datepicker__header">
            <button
              type="button"
              className="datepicker__nav"
              onClick={prevMonth}
              disabled={!canGoPrev}
              aria-label="Previous month"
            >
              <ArrowLeftIcon size={13} />
            </button>
            <span className="datepicker__month">
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              className="datepicker__nav"
              onClick={nextMonth}
              aria-label="Next month"
            >
              <ArrowRightIcon size={13} />
            </button>
          </div>

          <div className="datepicker__weekdays">
            {WEEKDAYS.map((wd) => (
              <span key={wd}>{wd}</span>
            ))}
          </div>

          <div className="datepicker__grid">
            {calendarCells.map((day, idx) => {
              if (!day) return <span key={`empty-${idx}`} className="datepicker__empty" />;
              const iso = toISO(viewYear, viewMonth, day);
              const isPast = iso < minDate;
              const isBeforeCheckIn = activePopover === 'checkout' && !!checkIn && iso < checkIn;
              const isDisabled = isPast || isBeforeCheckIn;
              const isCheckIn = iso === checkIn;
              const isCheckOut = iso === checkOut;
              const isInRange = !!checkIn && !!checkOut && iso > checkIn && iso < checkOut;

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleSelectDay(day)}
                  className={[
                    'datepicker__day',
                    isCheckIn || isCheckOut ? 'datepicker__day--selected' : '',
                    isInRange ? 'datepicker__day--range' : '',
                    iso === minDate ? 'datepicker__day--today' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="datepicker__footer">
            <button
              type="button"
              className="datepicker__clear"
              onClick={() => {
                onCheckInChange('');
                onCheckOutChange('');
              }}
            >
              Clear dates
            </button>
            <button
              type="button"
              className="datepicker__done"
              onClick={() => setActivePopover(null)}
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Luxury Custom Guests Popover */}
      {activePopover === 'guests' && (
        <div className="guests-popover" role="dialog" aria-label="Select Guests">
          <div className="guests-row">
            <div>
              <strong>Adults</strong>
              <span>Ages 13+</span>
            </div>
            <div className="guests-stepper">
              <button
                type="button"
                aria-label="Decrease adults"
                disabled={adults <= 1}
                onClick={() => {
                  const next = Math.max(1, adults - 1);
                  setAdults(next);
                  updateGuestsLabel(next, children);
                }}
              >
                −
              </button>
              <span>{adults}</span>
              <button
                type="button"
                aria-label="Increase adults"
                disabled={adults >= 6}
                onClick={() => {
                  const next = Math.min(6, adults + 1);
                  setAdults(next);
                  updateGuestsLabel(next, children);
                }}
              >
                +
              </button>
            </div>
          </div>

          <div className="guests-row">
            <div>
              <strong>Children</strong>
              <span>Ages 2–12</span>
            </div>
            <div className="guests-stepper">
              <button
                type="button"
                aria-label="Decrease children"
                disabled={children <= 0}
                onClick={() => {
                  const next = Math.max(0, children - 1);
                  setChildren(next);
                  updateGuestsLabel(adults, next);
                }}
              >
                −
              </button>
              <span>{children}</span>
              <button
                type="button"
                aria-label="Increase children"
                disabled={children >= 4}
                onClick={() => {
                  const next = Math.min(4, children + 1);
                  setChildren(next);
                  updateGuestsLabel(adults, next);
                }}
              >
                +
              </button>
            </div>
          </div>

          <div className="datepicker__footer">
            <span className="guests-note">Couples · Breakfast included</span>
            <button
              type="button"
              className="datepicker__done"
              onClick={() => setActivePopover(null)}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
