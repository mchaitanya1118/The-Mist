'use client';

import React from 'react';
import { ArrowRightIcon } from './Icons';

interface PoolFeatureSectionProps {
  onDiscoverPool: () => void;
}

export function PoolFeatureSection({ onDiscoverPool }: PoolFeatureSectionProps) {
  return (
    <section className="pool-banner" id="pool-villas">
      <img
        src="/images/pool-infinity-view.jpg"
        alt="Infinity pool overlooking misty Kerala hills"
        className="pool-banner__img"
        loading="lazy"
        decoding="async"
      />
      <div className="pool-banner__gradient" aria-hidden="true" />

      <div className="pool-banner__inner">
        <div className="pool-banner__content">
          <h2 className="pool-banner__title">
            A View
            <br />
            Like No Other
          </h2>
          <p className="pool-banner__copy">
            Soak in the infinity pool as the mountains unfold before you.
          </p>
          <button
            type="button"
            className="btn-gold btn-gold--pool"
            onClick={onDiscoverPool}
          >
            Discover the Pool Villas <ArrowRightIcon size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
