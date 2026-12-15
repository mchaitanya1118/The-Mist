'use client';

import React, { useState, useMemo, useEffect } from 'react';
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
import {
  STAYS,
  EXPERIENCES,
  GALLERY_ITEMS,
  RESORT_PHONES,
  RESORT_DESTINATIONS,
  type ExperienceItem,
} from '../lib/resort-data';
import type { ResortStore } from '../lib/store';

export default function HomePage() {
  const [store, setStore] = useState<ResortStore | null>(null);

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Adults');
  const [selectedStay, setSelectedStay] = useState('Eagle Eye Nest');

  const [bookingOpen, setBookingOpen] = useState(false);
  const [watchOpen, setWatchOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/resort', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ResortStore | null) => {
        if (data) setStore(data);
      })
      .catch(() => {});
  }, []);

  const stays = store?.stays ?? STAYS;
  const experiences = store?.experiences ?? EXPERIENCES;
  const gallery = store?.gallery ?? GALLERY_ITEMS;
  const settings = store?.settings;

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
        eyebrow={settings?.heroEyebrow}
        titleLine1={settings?.heroTitleLine1}
        titleLine2={settings?.heroTitleLine2}
        subtitle={settings?.heroSubtitle}
      />

      <WelcomeSection
        microLabel={settings?.welcomeMicroLabel}
        title={settings?.welcomeTitle}
        copy={settings?.welcomeCopy}
      />

      <StaysSection stays={stays} onSelectStay={(stayName) => openBooking(stayName)} />

      <ExperiencesSection
        experiences={experiences}
        onSelectExperience={(exp) => setActiveExperience(exp)}
      />

      <PoolFeatureSection
        onDiscoverPool={() => openBooking(stays[2]?.name || 'Eagle Eye Nest with Pool')}
      />

      <GallerySection items={gallery} onOpenLightbox={(idx) => setLightboxIndex(idx)} />

      <PlanEscapeSection
        stays={stays}
        primaryPhone={settings?.primaryPhone ?? RESORT_PHONES.primary}
        primaryPhoneDisplay={settings?.primaryPhoneDisplay ?? RESORT_PHONES.primaryDisplay}
        secondaryPhone={settings?.secondaryPhone ?? RESORT_PHONES.secondary}
        secondaryPhoneDisplay={settings?.secondaryPhoneDisplay ?? RESORT_PHONES.secondaryDisplay}
        locationText={settings?.locationText}
        destinations={settings?.destinations ?? RESORT_DESTINATIONS}
        onBookNow={(stayName) => openBooking(stayName)}
      />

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
        stays={stays}
        primaryPhone={settings?.primaryPhone ?? RESORT_PHONES.primary}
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
        items={gallery}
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
