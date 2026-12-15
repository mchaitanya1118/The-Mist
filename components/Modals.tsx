'use client';

import React, { useState, type FormEvent } from 'react';
import {
  STAYS,
  EXPERIENCES,
  GALLERY_ITEMS,
  RESORT_PHONES,
  type StayItem,
  type ExperienceItem,
  type GalleryItem,
} from '../lib/resort-data';
import { ArrowLeftIcon, ArrowRightIcon, GoldBrushDivider } from './Icons';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  selectedStay: string;
  onSelectStay: (stay: string) => void;
  checkIn: string;
  checkOut: string;
  guests: string;
  minDate: string;
  onCheckInChange: (v: string) => void;
  onCheckOutChange: (v: string) => void;
  onGuestsChange: (v: string) => void;
  stays?: StayItem[];
  primaryPhone?: string;
}

export function BookingModal({
  open,
  onClose,
  selectedStay,
  onSelectStay,
  checkIn,
  checkOut,
  guests,
  minDate,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
  stays = STAYS,
  primaryPhone = RESORT_PHONES.primary,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!checkIn || !checkOut || checkOut <= checkIn) {
      setError('Please select a check-out date after your check-in date.');
      return;
    }
    setError('');
    setSubmitting(true);

    try {
      await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName: name,
          mobile,
          stayName: selectedStay,
          checkIn,
          checkOut,
          guests,
          notes,
          status: 'pending',
        }),
      });
    } catch {
      // Continue to WhatsApp even if background save fails
    } finally {
      setSubmitting(false);
    }

    const message = [
      'Hello The Mist, I would like to reserve a stay.',
      `Name: ${name}`,
      `Mobile: ${mobile}`,
      `Villa: ${selectedStay}`,
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut}`,
      `Guests: ${guests}`,
      notes ? `Special Requests: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${primaryPhone}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSubmitted(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Book Your Stay">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
          ×
        </button>
        <p className="micro-label">RESERVATIONS · KERALA</p>
        <h2 className="modal-title">Book Your Stay</h2>
        <GoldBrushDivider className="modal-divider" />
        <p className="modal-subtitle">
          Share your preferred dates and villa — our concierge will confirm live availability on
          WhatsApp.
        </p>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label className="modal-field">
            <span>Full Name</span>
            <input
              type="text"
              required
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="modal-field">
            <span>Mobile / WhatsApp Number</span>
            <input
              type="tel"
              required
              placeholder="+91 98765 43210"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </label>

          <label className="modal-field">
            <span>Preferred Villa</span>
            <select value={selectedStay} onChange={(e) => onSelectStay(e.target.value)}>
              {stays.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} — ₹ {s.price} / night
                </option>
              ))}
            </select>
          </label>

          <div className="modal-row">
            <label className="modal-field">
              <span>Check In</span>
              <input
                type="date"
                required
                min={minDate}
                value={checkIn}
                onChange={(e) => onCheckInChange(e.target.value)}
              />
            </label>
            <label className="modal-field">
              <span>Check Out</span>
              <input
                type="date"
                required
                min={checkIn || minDate}
                value={checkOut}
                onChange={(e) => onCheckOutChange(e.target.value)}
              />
            </label>
          </div>

          <label className="modal-field">
            <span>Guests</span>
            <select value={guests} onChange={(e) => onGuestsChange(e.target.value)}>
              <option value="2 Adults">2 Adults</option>
              <option value="1 Adult">1 Adult</option>
              <option value="3 Adults">3 Adults</option>
              <option value="2 Adults, 1 Child">2 Adults, 1 Child</option>
              <option value="2 Adults, 2 Children">2 Adults, 2 Children</option>
            </select>
          </label>

          <label className="modal-field">
            <span>Special Requests (Optional)</span>
            <input
              type="text"
              placeholder="Anniversary setup, Jeep safari, early check-in..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>

          {error && <p className="modal-error">{error}</p>}
          {submitted && (
            <p className="modal-success">
              Reservation saved &amp; WhatsApp enquiry opened. Our reservations team will confirm shortly.
            </p>
          )}

          <button type="submit" className="btn-gold btn-gold--full" disabled={submitting}>
            {submitting ? 'Saving Enquiry...' : 'Continue on WhatsApp'} <ArrowRightIcon size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}

interface ExperienceModalProps {
  experience: ExperienceItem | null;
  onClose: () => void;
  onEnquire: (expTitle: string) => void;
}

export function ExperienceModal({ experience, onClose, onEnquire }: ExperienceModalProps) {
  if (!experience) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card modal-card--exp" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="exp-modal__media">
          <img src={experience.image} alt={experience.title} />
        </div>
        <div className="exp-modal__body">
          <p className="micro-label">CURATED EXPERIENCE</p>
          <h2 className="modal-title">{experience.title}</h2>
          <GoldBrushDivider className="modal-divider" />
          <p className="modal-subtitle">{experience.description}</p>
          <button
            type="button"
            className="btn-gold btn-gold--full"
            onClick={() => onEnquire(experience.title)}
          >
            Include in Your Stay <ArrowRightIcon size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

interface WatchModalProps {
  open: boolean;
  onClose: () => void;
  onBook: () => void;
}

export function WatchExperienceModal({ open, onClose, onBook }: WatchModalProps) {
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card modal-card--watch" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <p className="micro-label">THE MIST · FILM PREVIEW</p>
        <h2 className="modal-title">Wake Up Above the Clouds</h2>
        <GoldBrushDivider className="modal-divider" />
        <div className="watch-reel">
          <img src="/images/hero-aerial.jpg" alt="The Mist aerial tea plantation view" />
          <div className="watch-reel__caption">
            <span>Munnar &amp; Western Ghats Tea Estates · 1,650m Elevation</span>
          </div>
        </div>
        <p className="modal-subtitle">
          Float between mist-draped ridges, sip freshly plucked estate tea on your private curved
          balcony, and unwind in heated infinity pools overlooking Kerala’s rolling emerald valleys.
        </p>
        <button
          type="button"
          className="btn-gold btn-gold--full"
          onClick={() => {
            onClose();
            onBook();
          }}
        >
          Plan Your Stay <ArrowRightIcon size={15} />
        </button>
      </div>
    </div>
  );
}

interface LightboxModalProps {
  index: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
  items?: GalleryItem[];
}

export function LightboxModal({
  index,
  onClose,
  onChangeIndex,
  items = GALLERY_ITEMS,
}: LightboxModalProps) {
  if (index === null || !items[index]) return null;
  const item = items[index];
  const total = items.length;

  return (
    <div className="lightbox-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close gallery">
        ×
      </button>
      <button
        type="button"
        className="lightbox-nav lightbox-nav--prev"
        onClick={(e) => {
          e.stopPropagation();
          onChangeIndex((index - 1 + total) % total);
        }}
        aria-label="Previous photo"
      >
        <ArrowLeftIcon size={18} />
      </button>
      <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.alt} />
        <figcaption>
          <span>{item.caption}</span>
          <small>
            0{index + 1} / 0{total}
          </small>
        </figcaption>
      </figure>
      <button
        type="button"
        className="lightbox-nav lightbox-nav--next"
        onClick={(e) => {
          e.stopPropagation();
          onChangeIndex((index + 1) % total);
        }}
        aria-label="Next photo"
      >
        <ArrowRightIcon size={18} />
      </button>
    </div>
  );
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectStay: (name: string) => void;
  onSelectExperience: (exp: ExperienceItem) => void;
}

export function SearchModal({
  open,
  onClose,
  onSelectStay,
  onSelectExperience,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedStays = STAYS.filter(
    (s) => !q || s.name.toLowerCase().includes(q) || s.subtitle.toLowerCase().includes(q)
  );
  const matchedExps = EXPERIENCES.filter(
    (e) => !q || e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)
  );

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search The Mist">
      <div className="modal-card modal-card--search" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close search">
          ×
        </button>
        <p className="micro-label">EXPLORE THE MIST</p>
        <h2 className="modal-title">Search Villas &amp; Experiences</h2>
        <input
          type="search"
          autoFocus
          className="search-input"
          placeholder="Search Eagle Eye Nest, Luxury Glamps, Pool, Jeep Safaris..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <div className="search-results">
          {matchedStays.length > 0 && (
            <div className="search-group">
              <h4>Stays</h4>
              {matchedStays.map((s) => (
                <button
                  type="button"
                  key={s.id}
                  className="search-item"
                  onClick={() => {
                    onClose();
                    onSelectStay(s.name);
                  }}
                >
                  <span>{s.name}</span>
                  <small>₹ {s.price} / night</small>
                </button>
              ))}
            </div>
          )}

          {matchedExps.length > 0 && (
            <div className="search-group">
              <h4>Experiences</h4>
              {matchedExps.map((exp) => (
                <button
                  type="button"
                  key={exp.id}
                  className="search-item"
                  onClick={() => {
                    onClose();
                    onSelectExperience(exp);
                  }}
                >
                  <span>{exp.title}</span>
                  <small>Curated</small>
                </button>
              ))}
            </div>
          )}

          {matchedStays.length === 0 && matchedExps.length === 0 && (
            <p className="modal-subtitle">No matching stays or experiences found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
