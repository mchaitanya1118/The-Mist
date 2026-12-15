'use client';

import React, { useState } from 'react';
import { GALLERY_ITEMS, type GalleryItem } from '../lib/resort-data';
import { GoldBrushDivider, ArrowLeftIcon, ArrowRightIcon } from './Icons';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
  items?: GalleryItem[];
}

export function GallerySection({ onOpenLightbox, items = GALLERY_ITEMS }: GallerySectionProps) {
  const [startIndex, setStartIndex] = useState(0);
  const total = items.length || 1;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleCount = Math.min(4, items.length);
  const visibleItems: { item: GalleryItem; realIndex: number }[] = Array.from(
    { length: visibleCount },
    (_, offset) => {
      const idx = (startIndex + offset) % total;
      return { item: items[idx], realIndex: idx };
    }
  );

  return (
    <section className="gallery paper-texture" id="gallery">
      <div className="gallery__inner">
        <div className="gallery__intro">
          <h2 className="gallery__title">Gallery</h2>
          <GoldBrushDivider className="gallery__divider" />
          <p className="gallery__copy">
            A visual journey through The Mist — from luxury stays to breathtaking views.
          </p>

          <div className="gallery__controls">
            <button
              type="button"
              className="gallery__nav-btn"
              onClick={handlePrev}
              aria-label="Previous gallery photos"
            >
              <ArrowLeftIcon size={14} />
            </button>
            <button
              type="button"
              className="gallery__nav-btn"
              onClick={handleNext}
              aria-label="Next gallery photos"
            >
              <ArrowRightIcon size={14} />
            </button>
          </div>
        </div>

        <div className="gallery__strip">
          {visibleItems.map(({ item, realIndex }) => (
            <button
              type="button"
              key={`${item.id}-${realIndex}`}
              className="gallery__card"
              onClick={() => onOpenLightbox(realIndex)}
              aria-label={`View ${item.caption}`}
            >
              <img src={item.src} alt={item.alt} className="gallery__img" loading="lazy" decoding="async" />
              <span className="gallery__caption">{item.caption}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
