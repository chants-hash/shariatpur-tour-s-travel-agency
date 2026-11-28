'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '@/lib/agency-data';

interface NavbarProps {
  lang: Language;
  onBookClick: () => void;
}

export default function Navbar({ lang, onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {
      href: '#services',
      label: lang === 'en' ? 'Services' : 'সেবাসমূহ',
    },
    {
      href: '#work-visas',
      label: lang === 'en' ? 'Work Visas' : 'ওয়ার্ক ভিসা',
    },
    {
      href: '#malaysia-2026',
      label: lang === 'en' ? 'Malaysia 2026' : 'মালয়েশিয়া ২০২৬',
    },
    {
      href: '#gallery',
      label: lang === 'en' ? 'Notices' : 'বিজ্ঞপ্তি',
    },
    {
      href: '#contact',
      label: lang === 'en' ? 'Contact' : 'যোগাযোগ',
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 md:gap-8 px-4 sm:px-6 lg:px-8 h-16">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-sm sm:text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap truncate max-w-[175px] sm:max-w-none shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
        >
          {lang === 'en' ? 'Shariatpur Tours & Travel' : 'শরীয়তপুর ট্যুরস অ্যান্ড ট্রাভেল'}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-slate-950 hover:underline underline-offset-8 decoration-sky-600 decoration-2 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (plus mobile menu toggle on small screens) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            {lang === 'en' ? 'Book Ticket' : 'টিকিট বুকিং'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
