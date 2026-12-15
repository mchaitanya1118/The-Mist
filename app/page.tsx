'use client';

import React, { useState, useMemo } from 'react';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { WelcomeSection } from '../components/WelcomeSection';
import { StaysSection } from '../components/StaysSection';
import { ExperiencesSection } from '../components/ExperiencesSection';
import { PoolFeatureSection } from '../components/PoolFeatureSection';
import { GallerySection } from '../components/GallerySection';
import { PlanEscapeSection } from '../components/PlanEscapeSection';
import {
  BookingModal,
  ExperienceModal,
  WatchExperienceModal,
  LightboxModal,
  SearchModal,
} from '../components/Modals';
import { type ExperienceItem } from '../lib/resort-data';

export default function HomePage() {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Adults');
  const [selectedStay, setSelectedStay] = useState('Eagle Eye Nest');

  const [bookingOpen, setBookingOpen] = useState(false);
  const [watchOpen, setWatchOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const minDate = useMemo(() => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }, []);

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    if (checkOut && value >= checkOut) {
      setCheckOut('');
    }
  };

  const openBooking = (stayName?: string) => {
    if (stayName) setSelectedStay(stayName);
    setBookingOpen(true);
  };

  return (
    <main className="page-shell">
      <Header
        onBookClick={(stayName) => openBooking(stayName)}
        onSearchClick={() => setSearchOpen(true)}
      />

      <HeroSection
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
        minDate={minDate}
        onCheckInChange={handleCheckInChange}
        onCheckOutChange={setCheckOut}
        onGuestsChange={setGuests}
        onCheckAvailability={() => openBooking()}
        onWatchClick={() => setWatchOpen(true)}
      />

      <WelcomeSection />

      <StaysSection onSelectStay={(stayName) => openBooking(stayName)} />

      <ExperiencesSection onSelectExperience={(exp) => setActiveExperience(exp)} />

      <PoolFeatureSection onDiscoverPool={() => openBooking('Eagle Eye Nest with Pool')} />

      <GallerySection onOpenLightbox={(idx) => setLightboxIndex(idx)} />

      <PlanEscapeSection onBookNow={(stayName) => openBooking(stayName)} />

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        selectedStay={selectedStay}
        onSelectStay={setSelectedStay}
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
        minDate={minDate}
        onCheckInChange={handleCheckInChange}
        onCheckOutChange={setCheckOut}
        onGuestsChange={setGuests}
      />

      <ExperienceModal
        experience={activeExperience}
        onClose={() => setActiveExperience(null)}
        onEnquire={() => {
          setActiveExperience(null);
          openBooking();
        }}
      />

      <WatchExperienceModal
        open={watchOpen}
        onClose={() => setWatchOpen(false)}
        onBook={() => openBooking()}
      />

      <LightboxModal
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectStay={(stayName) => openBooking(stayName)}
        onSelectExperience={(exp) => setActiveExperience(exp)}
      />
    </main>
  );
}
