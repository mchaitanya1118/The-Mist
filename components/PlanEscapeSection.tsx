'use client';

import React from 'react';
import { GoldLeafEmblem, ArrowRightIcon, BrandLogo } from './Icons';
import { RESORT_PHONES, RESORT_DESTINATIONS, STAYS } from '../lib/resort-data';

interface PlanEscapeSectionProps {
  onBookNow: (stayName?: string) => void;
}

export function PlanEscapeSection({ onBookNow }: PlanEscapeSectionProps) {
  return (
    <>
      <section className="escape-cta" id="escape">
        <div className="escape-cta__bg" aria-hidden="true" />
        <div className="escape-cta__top-fade" aria-hidden="true" />
        <div className="escape-cta__shade" aria-hidden="true" />

        <div className="escape-cta__content">
          <div className="escape-cta__emblem">
            <GoldLeafEmblem />
          </div>
          <h2 className="escape-cta__title">Plan Your Escape</h2>
          <p className="escape-cta__copy">
            Reserve your stay and experience the most enchanting mountain retreat in Kerala.
          </p>
          <button type="button" className="btn-gold btn-gold--escape" onClick={() => onBookNow()}>
            Book Your Stay Now <ArrowRightIcon size={14} />
          </button>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <a href="#home" aria-label="Back to top">
              <BrandLogo variant="light" />
            </a>
            <p className="site-footer__tagline">
              A hidden paradise in Kerala’s hills — stay above the tea gardens, wake up to misty
              mountains, and immerse in the calm beauty of nature.
            </p>
          </div>

          <div className="site-footer__col">
            <h4>Explore</h4>
            <a href="#about">About The Mist</a>
            <a href="#stays">Our Stays</a>
            <a href="#experiences">Experiences</a>
            <a href="#pool-villas">Pool Villas</a>
            <a href="#gallery">Gallery</a>
          </div>

          <div className="site-footer__col">
            <h4>Accommodations</h4>
            {STAYS.map((stay) => (
              <button
                key={stay.id}
                type="button"
                className="site-footer__link-btn"
                onClick={() => onBookNow(stay.name)}
              >
                {stay.name}
              </button>
            ))}
          </div>

          <div className="site-footer__col">
            <h4>Reservations</h4>
            <a href={`tel:+${RESORT_PHONES.primary}`}>{RESORT_PHONES.primaryDisplay}</a>
            <a href={`tel:+${RESORT_PHONES.secondary}`}>{RESORT_PHONES.secondaryDisplay}</a>
            <a
              href={`https://wa.me/${RESORT_PHONES.primary}?text=${encodeURIComponent(
                'Hello The Mist, I would like to enquire about a stay.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="site-footer__whatsapp"
            >
              WhatsApp Concierge <ArrowRightIcon size={12} />
            </a>
            <span className="site-footer__location">Vagamon · Idukki · Kerala, India</span>
          </div>
        </div>

        <div className="site-footer__destinations">
          <span className="site-footer__dest-label">Resorts Available In</span>
          <p className="site-footer__dest-list">
            {RESORT_DESTINATIONS.join('  ·  ')}
          </p>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 The Mist Mountain Retreat, Kerala. All rights reserved.</span>
          <div className="site-footer__legal">
            <a href="#home">Privacy Policy</a>
            <span>·</span>
            <a href="#home">Terms &amp; Conditions</a>
          </div>
        </div>
      </footer>
    </>
  );
}
