'use client';

import React, { useState, useEffect, useRef } from 'react';
import { BrandLogo, ChevronDownIcon, SearchIcon, ArrowRightIcon } from './Icons';
import { STAYS, EXPERIENCES } from '../lib/resort-data';

interface HeaderProps {
  onBookClick: (stayName?: string) => void;
  onSearchClick: () => void;
}

export function Header({ onBookClick, onSearchClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'stay' | 'experiences' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="site-header__inner" ref={navRef}>
        <a href="#home" className="site-header__brand" aria-label="The Mist Mountain Retreat Home">
          <BrandLogo variant="dark" />
        </a>

        <nav className={`site-nav ${mobileOpen ? 'site-nav--open' : ''}`} aria-label="Primary">
          <div
            className="site-nav__dropdown"
            onMouseEnter={() => setOpenDropdown('stay')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              className="site-nav__link site-nav__trigger"
              onClick={() => setOpenDropdown(openDropdown === 'stay' ? null : 'stay')}
              aria-expanded={openDropdown === 'stay'}
            >
              Stay <ChevronDownIcon size={11} />
            </button>
            {openDropdown === 'stay' && (
              <div className="site-nav__menu">
                {STAYS.map((stay) => (
                  <a
                    key={stay.id}
                    href="#stays"
                    className="site-nav__menu-item"
                    onClick={() => {
                      setOpenDropdown(null);
                      setMobileOpen(false);
                    }}
                  >
                    <span>{stay.name}</span>
                    <small>₹ {stay.price} / night</small>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div
            className="site-nav__dropdown"
            onMouseEnter={() => setOpenDropdown('experiences')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              className="site-nav__link site-nav__trigger"
              onClick={() => setOpenDropdown(openDropdown === 'experiences' ? null : 'experiences')}
              aria-expanded={openDropdown === 'experiences'}
            >
              Experiences <ChevronDownIcon size={11} />
            </button>
            {openDropdown === 'experiences' && (
              <div className="site-nav__menu">
                {EXPERIENCES.map((exp) => (
                  <a
                    key={exp.id}
                    href="#experiences"
                    className="site-nav__menu-item"
                    onClick={() => {
                      setOpenDropdown(null);
                      setMobileOpen(false);
                    }}
                  >
                    <span>{exp.title}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#experiences" className="site-nav__link" onClick={() => setMobileOpen(false)}>
            Dining
          </a>
          <a href="#gallery" className="site-nav__link" onClick={() => setMobileOpen(false)}>
            Gallery
          </a>
          <a href="#about" className="site-nav__link" onClick={() => setMobileOpen(false)}>
            About
          </a>
          <a href="#contact" className="site-nav__link" onClick={() => setMobileOpen(false)}>
            Contact
          </a>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="site-header__search"
            onClick={onSearchClick}
            aria-label="Search stays and experiences"
          >
            <SearchIcon size={18} />
          </button>

          <button
            type="button"
            className="btn-gold btn-gold--header"
            onClick={() => onBookClick()}
          >
            Book Your Stay <ArrowRightIcon size={14} />
          </button>

          <button
            type="button"
            className="site-header__burger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
