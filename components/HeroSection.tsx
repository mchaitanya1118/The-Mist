'use client';

import React from 'react';
import { PlayCircleIcon, ArrowRightIcon, MouseScrollIcon } from './Icons';
import { BookingBar } from './BookingBar';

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
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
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
  eyebrow = 'LUXURY • NATURE • TRANQUILITY',
  titleLine1 = 'A Hidden Paradise',
  titleLine2 = 'in Kerala’s Hills',
  subtitle = 'Stay above the tea gardens, wake up to misty mountains, and immerse in the calm beauty of nature.',
}: HeroSectionProps) {
  const eyebrowParts = eyebrow.split('•').map((s) => s.trim()).filter(Boolean);

  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__vignette" aria-hidden="true" />
      <div className="hero__top-mist" aria-hidden="true" />

      <div className="hero__container">
        <div className="hero__content">
          <p className="hero__eyebrow">
            {eyebrowParts.map((part, idx) => (
              <React.Fragment key={part + idx}>
                {idx > 0 && <span className="hero__dot">•</span>}
                {part}
              </React.Fragment>
            ))}
          </p>

          <h1 className="hero__title">
            {titleLine1}
            <br />
            {titleLine2}
          </h1>

          <p className="hero__copy">{subtitle}</p>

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

      <BookingBar
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
        minDate={minDate}
        onCheckInChange={onCheckInChange}
        onCheckOutChange={onCheckOutChange}
        onGuestsChange={onGuestsChange}
        onCheckAvailability={onCheckAvailability}
      />
    </section>
  );
}
