'use client';

import React from 'react';
import { STAYS, type StayItem } from '../lib/resort-data';
import { ArrowRightIcon } from './Icons';

interface StaysSectionProps {
  onSelectStay: (stayName: string) => void;
  stays?: StayItem[];
}

export function StaysSection({ onSelectStay, stays = STAYS }: StaysSectionProps) {
  return (
    <section className="stays" id="stays">
      <div className="stays__bg-glow" aria-hidden="true" />
      <div className="stays__foliage-left" aria-hidden="true" />

      <div className="stays__inner">
        {/* Left Intro Column */}
        <div className="stays__intro">
          <h2 className="stays__title">Our Stays</h2>
          <span className="stays__hairline" aria-hidden="true" />
          <p className="stays__copy">
            Thoughtfully designed villas that blend luxury, privacy, and nature in perfect harmony.
          </p>
          <button
            type="button"
            className="btn-outline-light"
            onClick={() => onSelectStay(stays[0]?.name || 'Eagle Eye Nest')}
          >
            View All Villas <ArrowRightIcon size={14} />
          </button>
        </div>

        {/* Center Overlapping Hero Villa Cutout (rock-solid, zero layout shift) */}
        <div className="stays__featured">
          <div className="stays__villa-stage stays__villa-stage--cutout">
            <img
              src="/images/stays-nest-villa-cutout.png?v=2"
              alt="Eagle Eye Nest elevated thatched villa"
              className="stays__villa-img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* Right Interactive Villa List */}
        <div className="stays__list" role="list">
          {stays.map((stay) => (
            <div
              key={stay.id}
              role="listitem"
              className="stay-card"
              onClick={() => onSelectStay(stay.name)}
            >
              <div className="stay-card__thumb">
                <img src={stay.image} alt={stay.name} loading="lazy" decoding="async" />
              </div>

              <div className="stay-card__info">
                <h3 className="stay-card__name">{stay.name}</h3>
                <p className="stay-card__sub">{stay.subtitle}</p>
                <p className="stay-card__price">
                  <strong>₹ {stay.price}</strong> <span>/ couple · breakfast incl.</span>
                </p>
              </div>

              <button
                type="button"
                className="stay-card__arrow"
                aria-label={`Book ${stay.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectStay(stay.name);
                }}
              >
                <ArrowRightIcon size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
