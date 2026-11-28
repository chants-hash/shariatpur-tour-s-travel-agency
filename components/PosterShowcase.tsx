'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Maximize2, X } from 'lucide-react';
import { OFFICIAL_POSTERS, type AgencyPoster, type Language } from '@/lib/agency-data';
import { filterGalleryPosters } from '@/lib/travel-logic';

interface PosterShowcaseProps {
  lang: Language;
}

export default function PosterShowcase({ lang }: PosterShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | AgencyPoster['category']>('all');
  const [activePoster, setActivePoster] = useState<AgencyPoster | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filteredPosters = filterGalleryPosters(OFFICIAL_POSTERS, selectedCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activePoster) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activePoster]);

  const filterButtons: {
    id: 'all' | AgencyPoster['category'];
    labelEn: string;
    labelBn: string;
  }[] = [
    { id: 'all', labelEn: 'All Notices (8)', labelBn: 'সকল বিজ্ঞপ্তি (৮)' },
    { id: 'ticketing', labelEn: 'Air Ticketing', labelBn: 'এয়ার টিকিট' },
    { id: 'work-visa', labelEn: 'Work Permits', labelBn: 'ওয়ার্ক ভিসা' },
    { id: 'malaysia-guide', labelEn: 'Malaysia 2026', labelBn: 'মালয়েশিয়া গাইড' },
    { id: 'brand', labelEn: 'Agency Banners', labelBn: 'এজেন্সি ব্যানার' },
  ];

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-16 lg:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-sky-700">
              {lang === 'en'
                ? 'Official Facebook Circulars & Announcements'
                : 'অফিসিয়াল ফেসবুক বিজ্ঞপ্তি ও ক্যাম্পেইন গ্যালারি'}
            </p>
            <h2
              id="gallery-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
            >
              {lang === 'en'
                ? 'Verified Agency Notices, Visa Flyers & Airline Bulletins'
                : 'আমাদের সাম্প্রতিক নিয়োগ বিজ্ঞপ্তি ও ভ্রমণ অফারসমূহ'}
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter official agency posters"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-lg"
          >
            {filterButtons.map((btn) => {
              const active = selectedCategory === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setSelectedCategory(btn.id)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {lang === 'en' ? btn.labelEn : btn.labelBn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Poster Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPosters.map((poster) => (
            <article
              key={poster.id}
              className="group rounded-xl border border-slate-200 bg-slate-50/50 overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] w-full bg-slate-900 overflow-hidden">
                <Image
                  src={poster.src}
                  alt={poster.title.en}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  referrerPolicy="no-referrer"
                  className="object-contain p-2 transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-4 bg-white">
                <div className="space-y-1">
                  <h3 className="font-display text-sm font-bold text-slate-950 leading-snug">
                    {lang === 'en' ? poster.title.en : poster.title.bn}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {lang === 'en' ? poster.subtitle.en : poster.subtitle.bn}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setActivePoster(poster)}
                    aria-label={`Inspect full notice: ${poster.title.en}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'View Full Notice' : 'পূর্ণ বিজ্ঞপ্তি দেখুন'}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native Accessible Lightbox Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setActivePoster(null)}
        aria-label={activePoster ? activePoster.title.en : 'Notice preview'}
        className="backdrop:bg-slate-950/80 m-auto w-full max-w-4xl rounded-xl border border-slate-800 bg-slate-950 text-white p-0 overflow-hidden"
      >
        {activePoster && (
          <div className="flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800">
              <div className="min-w-0">
                <h3 className="font-display text-sm sm:text-base font-bold text-white truncate">
                  {lang === 'en' ? activePoster.title.en : activePoster.title.bn}
                </h3>
                <p className="text-xs text-slate-400 truncate">
                  {lang === 'en' ? activePoster.subtitle.en : activePoster.subtitle.bn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePoster(null)}
                aria-label="Close full notice dialog"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>{lang === 'en' ? 'Close' : 'বন্ধ করুন'}</span>
              </button>
            </div>

            <div className="relative flex-1 overflow-auto p-4 flex items-center justify-center bg-slate-950">
              <Image
                src={activePoster.src}
                alt={activePoster.title.en}
                width={activePoster.width}
                height={activePoster.height}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] w-auto h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
