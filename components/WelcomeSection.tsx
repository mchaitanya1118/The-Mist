import React from 'react';
import {
  GoldBrushDivider,
  TeaLeavesGoldIcon,
  PanoramicViewsGoldIcon,
  PrivatePoolsGoldIcon,
  NatureExpGoldIcon,
} from './Icons';

const FEATURES = [
  {
    icon: <TeaLeavesGoldIcon />,
    line1: 'Tea Estate',
    line2: 'Stay',
  },
  {
    icon: <PanoramicViewsGoldIcon />,
    line1: 'Panoramic',
    line2: 'Views',
  },
  {
    icon: <PrivatePoolsGoldIcon />,
    line1: 'Private',
    line2: 'Pools',
  },
  {
    icon: <NatureExpGoldIcon />,
    line1: 'Nature',
    line2: 'Experiences',
  },
];

interface WelcomeSectionProps {
  microLabel?: string;
  title?: string;
  copy?: string;
}

export function WelcomeSection({
  microLabel = 'WELCOME TO THE MIST',
  title = 'THE MIST',
  copy = 'Experience a one-of-a-kind stay surrounded by lush tea gardens in Kerala’s hills, with spacious balconies offering breathtaking mountain and valley views. Featuring Balinese-inspired cottages, Jacuzzi glamps, and private pool villas for a serene, rejuvenating getaway.',
}: WelcomeSectionProps) {
  return (
    <section className="welcome paper-texture" id="about">
      <div className="welcome__inner">
        <div className="welcome__copy">
          <p className="micro-label">{microLabel}</p>
          <h2 className="welcome__title">{title}</h2>
          <GoldBrushDivider className="welcome__divider" />
          <p className="welcome__text">{copy}</p>
        </div>

        <div className="welcome__features">
          {FEATURES.map((item) => (
            <div className="welcome__feature" key={item.line1}>
              <div className="welcome__feature-icon">{item.icon}</div>
              <div className="welcome__feature-label">
                {item.line1}
                <br />
                {item.line2}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Atmospheric misty hills transition into Our Stays */}
      <div className="welcome__mist-hills" aria-hidden="true" />
    </section>
  );
}
