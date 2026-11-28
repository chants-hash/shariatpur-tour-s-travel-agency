'use client';

import React from 'react';
import Image from 'next/image';
import { PhoneCall, Mail, MapPin, ExternalLink } from 'lucide-react';
import { AGENCY_CONTACT, type Language } from '@/lib/agency-data';

interface ContactFooterProps {
  lang: Language;
  onBookTicket: () => void;
}

export default function ContactFooter({ lang, onBookTicket }: ContactFooterProps) {
  const directWhatsappHref = `https://wa.me/${AGENCY_CONTACT.primaryPhoneRaw}?text=${encodeURIComponent(
    'Hello Shariatpur Tours & Travel Agency, I need assistance with a flight ticket / visa inquiry.'
  )}`;

  return (
    <footer id="contact" className="bg-slate-950 text-slate-300">
      {/* Upper Contact & Office Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-b border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-amber-400/50 bg-slate-900 shrink-0">
                <Image
                  src={AGENCY_CONTACT.logoSrc}
                  alt="Shariatpur Tours and Travel Emblem"
                  fill
                  sizes="48px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  {lang === 'en' ? AGENCY_CONTACT.brandName : AGENCY_CONTACT.brandBn}
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === 'en'
                    ? AGENCY_CONTACT.recruitingPartner.en
                    : AGENCY_CONTACT.recruitingPartner.bn}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {lang === 'en'
                ? 'Visit our Nayapaltan Dhaka trade center desk or message us on WhatsApp for immediate air ticket fares, date changes, holiday bookings, and verified overseas work permits.'
                : 'বিমানের টিকিট বুকিং, তারিখ পরিবর্তন অথবা লাউস, ভিয়েতনাম ও মালয়েশিয়া ভিসার যেকোনো তথ্যের জন্য আমাদের নয়াপল্টন অফিসে যোগাযোগ করুন কিংবা সরাসরি হোয়াটসঅ্যাপ করুন।'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={directWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{lang === 'en' ? 'Chat on WhatsApp' : 'হোয়াটসঅ্যাপ মেসেজ দিন'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onBookTicket}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {lang === 'en' ? 'Open Booking Desk' : 'অনলাইন বুকিং ডেস্ক'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Phone & Email Directory */}
            <div className="space-y-4">
              <h3 className="font-display text-sm font-bold text-white">
                {lang === 'en' ? 'Direct Phone & Email Desk' : 'সরাসরি ফোন ও ইমেইল'}
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <PhoneCall className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
                  <div className="space-y-1">
                    <a
                      href={`tel:${AGENCY_CONTACT.primaryPhoneRaw}`}
                      className="block font-mono font-semibold text-white hover:text-amber-300 tabular-nums"
                    >
                      +880 1789-999910 (WhatsApp)
                    </a>
                    <a
                      href={`tel:${AGENCY_CONTACT.secondaryPhoneRaw}`}
                      className="block font-mono text-slate-300 hover:text-white tabular-nums"
                    >
                      +880 9611-081754
                    </a>
                    <a
                      href={`tel:${AGENCY_CONTACT.visaDeskPhoneRaw}`}
                      className="block font-mono text-slate-300 hover:text-white tabular-nums"
                    >
                      01822-722217 (Work Visa Desk)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <Mail className="w-4 h-4 text-sky-400 mt-1 shrink-0" />
                  <div className="space-y-1 break-all">
                    <a
                      href={`mailto:${AGENCY_CONTACT.primaryEmail}`}
                      className="block text-slate-200 hover:text-white"
                    >
                      {AGENCY_CONTACT.primaryEmail}
                    </a>
                    <a
                      href={`mailto:${AGENCY_CONTACT.secondaryEmail}`}
                      className="block text-slate-400 hover:text-slate-200 text-xs"
                    >
                      {AGENCY_CONTACT.secondaryEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Location & Navigation Mirror */}
            <div className="space-y-4">
              <h3 className="font-display text-sm font-bold text-white">
                {lang === 'en' ? 'Dhaka Visa & Ticketing Office' : 'ঢাকা অফিসের ঠিকানা'}
              </h3>

              <div className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                <MapPin className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-white">
                    {lang === 'en'
                      ? AGENCY_CONTACT.dhakaAddress.en
                      : AGENCY_CONTACT.dhakaAddress.bn}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {lang === 'en'
                      ? 'Serving passengers nationwide across Shariatpur & Dhaka · Saturday–Thursday, 9:30 AM – 8:30 PM'
                      : 'শরীয়তপুর ও ঢাকাসহ সারাদেশের যাত্রীদের সেবায় নিয়োজিত · শনি–বৃহস্পতিবার'}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
                <a href="#services" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Air Ticketing' : 'এয়ার টিকিট'}
                </a>
                <span aria-hidden="true">·</span>
                <a href="#work-visas" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Laos & Vietnam Visas' : 'লাউস ও ভিয়েতনাম'}
                </a>
                <span aria-hidden="true">·</span>
                <a href="#malaysia-2026" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Malaysia 2026 Checklist' : 'মালয়েশিয়া ২০২৬'}
                </a>
                <span aria-hidden="true">·</span>
                <a href="#gallery" className="hover:text-white transition-colors">
                  {lang === 'en' ? 'Official Notices' : 'বিজ্ঞপ্তি'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>
          © {new Date().getFullYear()} Shariatpur Tour&apos;s &amp; Travel Agency. All rights reserved.
        </p>
        <p>
          Travel More · Live Better · Nayapaltan, Dhaka-1000 &amp; Shariatpur
        </p>
      </div>
    </footer>
  );
}
