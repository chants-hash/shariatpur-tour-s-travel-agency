'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { AGENCY_CONTACT, type Language } from '@/lib/agency-data';

interface HeroSectionProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onPrimaryBook: () => void;
  onExploreVisas: () => void;
}

export default function HeroSection({
  lang,
  onLanguageChange,
  onPrimaryBook,
  onExploreVisas,
}: HeroSectionProps) {
  const stats = [
    {
      value: '14+',
      label: lang === 'en' ? 'Global Partner Airlines' : 'আন্তর্জাতিক এয়ারলাইন্স পার্টনার',
      sub: lang === 'en' ? 'Domestic & International' : 'অভ্যন্তরীণ ও আন্তর্জাতিক',
    },
    {
      value: '24/7',
      label: lang === 'en' ? 'Ticket Date Change Desk' : 'টিকিটের তারিখ পরিবর্তন সেবা',
      sub: lang === 'en' ? 'Shorten or Extend Validity' : 'মেয়াদ কমানো বা বাড়ানো',
    },
    {
      value: '$400',
      label: lang === 'en' ? 'Laos Monthly Base Salary' : 'লাউস মাসিক বেতন (USD)',
      sub: lang === 'en' ? '9h Duty + OT · Free Food & Stay' : 'থাকা ও খাওয়া কোম্পানী',
    },
    {
      value: 'RL-2599',
      label: lang === 'en' ? 'Verified Recruiting Partner' : 'অনুমোদিত রিক্রুটিং পার্টনার',
      sub: lang === 'en' ? 'Nayapaltan VIP Road, Dhaka' : 'নয়াপল্টন ভি আই পি রোড, ঢাকা',
    },
  ];

  return (
    <section id="top" className="relative bg-slate-950 text-white overflow-hidden border-b border-slate-800">
      {/* Subtle architectural radial lighting (non-neon, warm gold & sky tint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(2,132,199,0.22),transparent_48%),radial-gradient(circle_at_85%_15%,rgba(217,119,6,0.16),transparent_42%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 lg:pt-8 lg:pb-10">
        {/* Workspace Toolbar: Regional Marker + Language Segmented Control */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-300">
            <span className="font-medium text-amber-400">
              {lang === 'en' ? "Shariatpur Tour's & Travel Agency" : AGENCY_CONTACT.brandBn}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{lang === 'en' ? 'Nayapaltan, Dhaka & Shariatpur' : 'নয়াপল্টন, ঢাকা ও শরীয়তপুর'}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{lang === 'en' ? 'STR International Partner (R.L. 2599)' : 'এস টি আর ইন্টারন্যাশনাল (আর. এল. ২৫৯৯)'}</span>
          </div>

          {/* Interactive Language Switcher */}
          <div
            role="group"
            aria-label="Select website language"
            className="inline-flex items-center p-1 rounded-lg bg-slate-900 border border-slate-800 shrink-0"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('bn')}
              aria-pressed={lang === 'bn'}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bn'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-6 lg:pt-7">
          {/* Left Column: Proposition & Primary Action */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-amber-400/50 bg-slate-900 shrink-0">
                  <Image
                    src={AGENCY_CONTACT.logoSrc}
                    alt="Shariatpur Tours and Travel Agency Official Emblem"
                    fill
                    sizes="44px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <p className="text-sm font-medium text-sky-300 tracking-wide">
                  {lang === 'en'
                    ? 'Your Trusted Companion for Global Travel & Overseas Careers'
                    : 'আপনার স্বপ্নের গন্তব্যে উড়াল দিন বিশ্বস্ততার সাথে'}
                </p>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.15rem] font-bold tracking-tight text-white leading-[1.12] [text-wrap:balance]">
                {lang === 'en'
                  ? 'Worldwide Air Tickets, Date Changes & Verified Work Visas.'
                  : 'যেকোনো দেশের এয়ার টিকিট, তারিখ পরিবর্তন ও বিশ্বস্ত ওয়ার্ক পারমিট ভিসা।'}
              </h1>

              <p className="text-base text-slate-300 leading-relaxed max-w-xl">
                {lang === 'en'
                  ? 'Book domestic and international flights across Emirates, Qatar, Saudia, Singapore, Biman, and US-Bangla, modify ticket dates effortlessly, or apply for verified factory & construction work permits in Laos and Vietnam.'
                  : 'অভ্যন্তরীণ ও আন্তর্জাতিক সব এয়ারলাইন্সের টিকিট বুকিং, টিকিটের মেয়াদ কমানো বা বাড়ানো, হলিডে প্যাকেজ এবং লাউস, ভিয়েতনাম ও মালয়েশিয়াগামী যাত্রীদের সম্পূর্ণ নির্ভরযোগ্য ভিসা ও কাগজপত্র সহায়তা।'}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onPrimaryBook}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  <span>
                    {lang === 'en' ? 'Book or Change Air Ticket' : 'টিকিট বুকিং ও তারিখ পরিবর্তন'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onExploreVisas}
                  className="inline-flex items-center justify-center px-5 py-3 text-sm sm:text-base font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {lang === 'en' ? 'View Laos & Vietnam Visas' : 'লাউস ও ভিয়েতনাম ভিসা দেখুন'}
                </button>
              </div>

              {/* Direct Hotline Line — Clean Unboxed Text */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                <a
                  href={`tel:${AGENCY_CONTACT.primaryPhoneRaw}`}
                  className="inline-flex items-center gap-2 font-mono font-semibold text-white hover:text-amber-300 transition-colors tabular-nums"
                >
                  <PhoneCall className="w-4 h-4 text-amber-400" />
                  <span>01789-999910 (WhatsApp)</span>
                </a>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <a
                  href={`tel:${AGENCY_CONTACT.secondaryPhoneRaw}`}
                  className="font-mono text-slate-300 hover:text-white transition-colors tabular-nums"
                >
                  +880 9611-081754
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Authentic Agency Showcase (Unobstructed) */}
          <div className="lg:col-span-6 flex flex-col gap-3.5 justify-between">
            <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-900 aspect-[2/1] w-full">
              <Image
                src={AGENCY_CONTACT.familyFlightBannerSrc}
                alt="Shariatpur Tours and Travel Global Air Ticket Booking and Date Change Banner"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-900 aspect-[8/3] w-full">
              <Image
                src={AGENCY_CONTACT.coverBannerSrc}
                alt="Shariatpur Tours and Travel Agency Official Cover - Explore the World With Us"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip Below Hero Split */}
        <div className="mt-8 pt-6 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-0.5">
              <div className="font-mono text-2xl sm:text-3xl font-semibold text-amber-400 tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-white">
                {stat.label}
              </div>
              <div className="text-xs text-slate-400">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
