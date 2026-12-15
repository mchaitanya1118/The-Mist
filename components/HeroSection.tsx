'use client';

import React from 'react';
import {
  PlayCircleIcon,
  ArrowRightIcon,
  MouseScrollIcon,
  BedIcon,
  CalendarIcon,
  GuestsIcon,
  ChevronDownIcon,
} from './Icons';

interface HeroSectionProps {
  checkIn: string;
  checkOut: string;
  guests: string;
  minDate: string;
  onCheckInChange: (value: string) => void;
  onCheckOutChange: (value: string) => void;
  onGuestsChange: (value: string) => void;
  onCheckAvailability: () => void;
  onWatchClick: () => void;
}

function formatDateLabel(value: string) {
  if (!value) return 'Select Date';
  const [y, m, d] = value.split('-').map(Number);
  if (!y || !m || !d) return 'Select Date';
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function HeroSection({
  checkIn,
  checkOut,
  guests,
  minDate,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
  onCheckAvailability,
  onWatchClick,
}: HeroSectionProps) {
  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__vignette" aria-hidden="true" />
      <div className="hero__top-mist" aria-hidden="true" />

      <div className="hero__container">
        <div className="hero__content">
          <p className="hero__eyebrow">
            LUXURY <span className="hero__dot">•</span> NATURE <span className="hero__dot">•</span>{' '}
            TRANQUILITY
          </p>

          <h1 className="hero__title">
            A Hidden Paradise
            <br />
            in Kerala’s Hills
          </h1>

          <p className="hero__copy">
            Stay above the tea gardens, wake up to misty
            <br className="hide-sm" /> mountains, and immerse in the calm beauty of nature.
          </p>

          <button type="button" className="hero__watch" onClick={onWatchClick}>
            <PlayCircleIcon />
            <span>Watch the Experience</span>
          </button>

          <div className="hero__cta-wrap">
            <a href="#stays" className="btn-gold btn-gold--hero">
              Explore Stays <ArrowRightIcon size={15} />
            </a>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to Welcome section">
        <MouseScrollIcon />
        <span>Scroll</span>
      </a>

      {/* Glassmorphic Booking Bar */}
      <div className="booking-bar" role="region" aria-label="Quick availability search">
        <label className="booking-bar__field">
          <span className="booking-bar__icon">
            <BedIcon />
          </span>
          <span className="booking-bar__text">
            <span className="booking-bar__label">Check In</span>
            <span className="booking-bar__value">
              {formatDateLabel(checkIn)} <ChevronDownIcon size={11} />
            </span>
          </span>
          <input
            type="date"
            aria-label="Check In Date"
            className="booking-bar__native-input"
            min={minDate}
            value={checkIn}
            onChange={(e) => onCheckInChange(e.target.value)}
          />
        </label>

        <span className="booking-bar__sep" aria-hidden="true" />

        <label className="booking-bar__field">
          <span className="booking-bar__icon">
            <CalendarIcon />
          </span>
          <span className="booking-bar__text">
            <span className="booking-bar__label">Check Out</span>
            <span className="booking-bar__value">
              {formatDateLabel(checkOut)} <ChevronDownIcon size={11} />
            </span>
          </span>
          <input
            type="date"
            aria-label="Check Out Date"
            className="booking-bar__native-input"
            min={checkIn || minDate}
            value={checkOut}
            onChange={(e) => onCheckOutChange(e.target.value)}
          />
        </label>

        <span className="booking-bar__sep" aria-hidden="true" />

        <label className="booking-bar__field">
          <span className="booking-bar__icon">
            <GuestsIcon />
          </span>
          <span className="booking-bar__text">
            <span className="booking-bar__label">Guests</span>
            <span className="booking-bar__value">
              {guests} <ChevronDownIcon size={11} />
            </span>
          </span>
          <select
            aria-label="Number of guests"
            className="booking-bar__native-input"
            value={guests}
            onChange={(e) => onGuestsChange(e.target.value)}
          >
            <option value="2 Adults">2 Adults</option>
            <option value="1 Adult">1 Adult</option>
            <option value="3 Adults">3 Adults</option>
            <option value="2 Adults, 1 Child">2 Adults, 1 Child</option>
            <option value="2 Adults, 2 Children">2 Adults, 2 Children</option>
          </select>
        </label>

        <button
          type="button"
          className="btn-gold btn-gold--bar"
          onClick={onCheckAvailability}
        >
          Check Availability <ArrowRightIcon size={14} />
        </button>
      </div>
    </section>
  );
}
