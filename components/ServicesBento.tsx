'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { AGENCY_CONTACT, PARTNER_AIRLINES, type Language } from '@/lib/agency-data';
import type { InquiryServiceType } from '@/lib/travel-logic';

interface ServicesBentoProps {
  lang: Language;
  onSelectService: (service: InquiryServiceType, destination?: string) => void;
}

export default function ServicesBento({ lang, onSelectService }: ServicesBentoProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-sky-700">
            {lang === 'en' ? 'Core Travel & Visa Capabilities' : 'আমাদের প্রধান ভ্রমণ ও ভিসা সেবাসমূহ'}
          </p>
          <h2
            id="services-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
          >
            {lang === 'en'
              ? 'Complete Aviation Ticketing, Date Modification & Overseas Mobility'
              : 'আন্তর্জাতিক ও অভ্যন্তরীণ বিমানের টিকিট, তারিখ পরিবর্তন এবং ভিসা প্রসেসিং'}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {lang === 'en'
              ? 'From urgent one-way worker tickets and flexible return date extensions to family holiday packages, every booking is handled directly by our Dhaka and Shariatpur travel desk.'
              : 'জরুরী প্রবাসী টিকিট, টিকিটের মেয়াদ পরিবর্তন থেকে শুরু করে পরিবারের ভ্রমণ প্যাকেজ—প্রতিটি সেবা আমাদের দক্ষ টিমের মাধ্যমে সরাসরি প্রদান করা হয়।'}
          </p>
        </div>

        {/* Asymmetric Bento Grid (Single Elevation, Clean Hairline Borders) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 01. Marquee Span-2 Card: All Airlines Ticketing & Date Change */}
          <article className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col md:flex-row gap-8 justify-between">
            <div className="flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-500">
                  {lang === 'en'
                    ? 'Domestic · International · Reissue Desk'
                    : 'অভ্যন্তরীণ · আন্তর্জাতিক · তারিখ পরিবর্তন'}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
                  {lang === 'en'
                    ? '01. Global Air Ticket Booking & Date Change'
                    : '০১. সকল এয়ারলাইন্সের টিকিট বুকিং ও তারিখ পরিবর্তন'}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {lang === 'en'
                    ? 'Issue new domestic and international tickets at competitive agency fares, or shorten and extend existing flight dates across Middle East, Southeast Asia, Europe, and North America routes.'
                    : 'যেকোনো এয়ারলাইন্সের নতুন টিকিট বুকিং এবং আপনার বর্তমান টিকিটের তারিখ কমানো বা বাড়ানোর নির্ভরযোগ্য সেবা। মধ্যপ্রাচ্য, মালয়েশিয়া, ইউরোপ ও আমেরিকার সকল রুটে তাৎক্ষণিক সাপোর্ট।'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService('air-ticket', 'Dhaka (DAC) → Kuala Lumpur (KUL)')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Request Flight Fare' : 'টিকিটের মূল্য জানুন'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectService('date-change', 'Dhaka (DAC) → Jeddah / Riyadh (SAU)')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Modify Ticket Date' : 'টিকিটের তারিখ পরিবর্তন করুন'}</span>
                </button>
              </div>
            </div>

            <div className="md:w-64 lg:w-72 shrink-0 relative rounded-lg overflow-hidden bg-slate-100 aspect-[4/4.3]">
              <Image
                src={AGENCY_CONTACT.airlinesPosterSrc}
                alt="Shariatpur Tours and Travel All Airlines Ticket Booking and Date Change Poster"
                fill
                sizes="(max-width: 768px) 100vw, 288px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </article>

          {/* 02. Span-1 Card: Overseas Work Permits */}
          <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-slate-500">
                {lang === 'en' ? 'Laos · Vietnam · STR International' : 'লাউস · ভিয়েতনাম · আর. এল. ২৫৯৯'}
              </p>
              <h3 className="font-display text-xl font-bold text-slate-950">
                {lang === 'en'
                  ? '02. Verified Overseas Work Permits'
                  : '০২. সরকারি অনুমোদিত ওয়ার্ক পারমিট ভিসা'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'Urgent recruitment for Packaging Factory and Construction Workers in Laos (400 USD/month + company food & stay) and Vietnam (45,000 BDT/month + overtime) with STR International (R.L. 2599).'
                  : 'এস টি আর ইন্টারন্যাশনাল (আর. এল. ২৫৯৯)-এর মাধ্যমে লাউস (৪০০ USD + থাকা-খাওয়া ফ্রি) এবং ভিয়েতনামে (৪৫,০০০ টাকা + ওটি) ফ্যাক্টরি ও কনস্ট্রাকশন ওয়ার্কার নিয়োগ।'}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                9h Duty + Overtime
              </span>
              <a
                href="#work-visas"
                className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap shrink-0"
              >
                <span>{lang === 'en' ? 'Compare Visas' : 'ভিসার বিবরণ'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </article>

          {/* 03. Span-1 Card: Visa Assistance & Malaysia 2026 BMET */}
          <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-slate-500">
                {lang === 'en' ? 'BMET · Passport · Pre-Medical' : 'BMET · পাসপোর্ট · প্রাক-মেডিকেল'}
              </p>
              <h3 className="font-display text-xl font-bold text-slate-950">
                {lang === 'en'
                  ? '03. Visa & Malaysia 2026 Documentation'
                  : '০৩. ভিসা সহায়তা ও মালয়েশিয়া ২০২৬ গাইড'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'Step-by-step verification of passport validity, 35x45mm matte studio photos, bank account & nominee matching, NID copies, and mandatory BMET registration prior to medical exams.'
                  : 'মালয়েশিয়াগামী যাত্রীদের মেডিকেল করার পূর্বে পাসপোর্ট, ব্যাংক অ্যাকাউন্ট, নমিনি তথ্য ও বাধ্যতামূলক BMET রেজিস্ট্রেশনের পূর্ণাঙ্গ সহায়তা।'}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                8 Pre-Medical Checks
              </span>
              <a
                href="#malaysia-2026"
                className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap shrink-0"
              >
                <span>{lang === 'en' ? 'Open Checklist' : 'চেকলিস্ট দেখুন'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </article>

          {/* 04. Span-2 Card: Holiday, Hotel & Family Tour Packages */}
          <article className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col md:flex-row gap-8 justify-between items-center">
            <div className="md:w-72 lg:w-80 shrink-0 relative rounded-lg overflow-hidden bg-slate-100 aspect-[16/9] w-full">
              <Image
                src={AGENCY_CONTACT.holidayBannerSrc}
                alt="Let's Go Travel - Shariatpur Tours and Travel Holiday and Hotel Booking"
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="flex-1 space-y-4">
              <p className="text-xs font-medium text-slate-500">
                {lang === 'en'
                  ? 'Hotel Booking · Holiday Package · Tour Assistance'
                  : 'হোটেল বুকিং · হলিডে প্যাকেজ · ট্যুর প্ল্যান'}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
                {lang === 'en'
                  ? '04. Hotel Reservations & Custom Holiday Packages'
                  : '০৪. হোটেল বুকিং ও কাস্টম হলিডে ট্যুর প্যাকেজ'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'en'
                  ? 'Your contentment is our priority. Enjoy stress-free family vacations, hotel bookings, and guided international tours tailored to your schedule and budget.'
                  : 'আপনার সন্তুষ্টিই আমাদের প্রধান অগ্রাধিকার। দেশ ও বিদেশের দর্শনীয় স্থানে পরিবার বা বন্ধুদের সাথে নিশ্চিন্ত ভ্রমণের জন্য হোটেল ও ট্যুর প্যাকেজ বুকিং করুন।'}
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => onSelectService('holiday-package', 'Dhaka (DAC) → Dubai (DXB)')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-900 border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Plan Holiday Package' : 'হলিডে প্যাকেজ বুক করুন'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* 14 Partner Airlines Directory — Clean Hairline & Unboxed Typography */}
        <div className="pt-6 border-t border-slate-200 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-slate-900">
              {lang === 'en'
                ? 'Authorized Ticketing & Date-Change Coverage Across Major Airlines'
                : 'প্রধান এয়ারলাইন্সসমূহের টিকিট বুকিং ও তারিখ পরিবর্তন সেবা'}
            </h3>
            <span className="text-xs text-slate-500">
              {lang === 'en' ? 'All international & domestic carriers supported' : 'আন্তর্জাতিক ও অভ্যন্তরীণ সকল এয়ারলাইন্স'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-700">
            {PARTNER_AIRLINES.map((airline, index) => (
              <React.Fragment key={airline}>
                <span className="font-medium text-slate-800">{airline}</span>
                {index < PARTNER_AIRLINES.length - 1 && (
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
