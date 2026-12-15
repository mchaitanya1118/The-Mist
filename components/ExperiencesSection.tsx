'use client';

import React from 'react';
import { EXPERIENCES, type ExperienceItem } from '../lib/resort-data';
import {
  GoldBrushDivider,
  ExpTeaIcon,
  ExpDiningIcon,
  ExpSpaIcon,
  ExpTrailsIcon,
} from './Icons';

interface ExperiencesSectionProps {
  onSelectExperience: (exp: ExperienceItem) => void;
  experiences?: ExperienceItem[];
}

function renderIcon(key: ExperienceItem['iconKey']) {
  switch (key) {
    case 'tea':
      return <ExpTeaIcon />;
    case 'dining':
      return <ExpDiningIcon />;
    case 'spa':
      return <ExpSpaIcon />;
    case 'trails':
      return <ExpTrailsIcon />;
  }
}

export function ExperiencesSection({
  onSelectExperience,
  experiences = EXPERIENCES,
}: ExperiencesSectionProps) {
  return (
    <section className="experiences paper-texture" id="experiences">
      <div className="experiences__inner">
        <div className="experiences__intro">
          <h2 className="experiences__title">
            Experiences
            <br />
            Beyond Stay
          </h2>
          <GoldBrushDivider className="experiences__divider" />
          <p className="experiences__copy">
            Curated experiences that let you explore, relax, and reconnect with nature.
          </p>
        </div>

        <div className="experiences__grid">
          {experiences.map((exp) => (
            <button
              type="button"
              key={exp.id}
              className="exp-card"
              onClick={() => onSelectExperience(exp)}
            >
              <img src={exp.image} alt={exp.title} className="exp-card__img" loading="lazy" decoding="async" />
              <div className="exp-card__shade" aria-hidden="true" />
              <div className="exp-card__overlay">
                <span className="exp-card__icon">{renderIcon(exp.iconKey)}</span>
                <h3 className="exp-card__title">{exp.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
