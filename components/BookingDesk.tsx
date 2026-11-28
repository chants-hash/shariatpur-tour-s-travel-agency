'use client';

import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Plane, CalendarClock, Briefcase, Compass } from 'lucide-react';
import { AGENCY_CONTACT, POPULAR_ROUTES, type Language } from '@/lib/agency-data';
import {
  validateInquiryInput,
  generateBookingReference,
  buildWhatsAppUrl,
  type InquiryServiceType,
  type SubmittedInquiry,
  type ValidationErrors,
} from '@/lib/travel-logic';

interface BookingDeskProps {
  lang: Language;
  activeService: InquiryServiceType;
  prefilledDestination: string;
  onServiceChange: (service: InquiryServiceType) => void;
  onDestinationChange: (dest: string) => void;
}

export default function BookingDesk({
  lang,
  activeService,
  prefilledDestination,
  onServiceChange,
  onDestinationChange,
}: BookingDeskProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('2026-12-15');
  const [passengers, setPassengers] = useState(1);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedList, setSubmittedList] = useState<SubmittedInquiry[]>([]);

  const serviceTabs: {
    id: InquiryServiceType;
    labelEn: string;
    labelBn: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'air-ticket', labelEn: 'New Air Ticket', labelBn: 'নতুন এয়ার টিকিট', icon: Plane },
    { id: 'date-change', labelEn: 'Ticket Date Change', labelBn: 'টিকিটের তারিখ পরিবর্তন', icon: CalendarClock },
    { id: 'work-visa', labelEn: 'Work Permit Visa', labelBn: 'ওয়ার্ক পারমিট ভিসা', icon: Briefcase },
    { id: 'holiday-package', labelEn: 'Holiday & Hotel', labelBn: 'হলিডে ও হোটেল বুকিং', icon: Compass },
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = {
      serviceType: activeService,
      fullName,
      phone,
      routeOrCountry: prefilledDestination,
      preferredDate,
      passengers,
      notes,
    };

    const validation = validateInquiryInput(payload);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const nextSeq = submittedList.length + 1;
    const referenceId = generateBookingReference(activeService, nextSeq);
    const whatsappUrl = buildWhatsAppUrl(AGENCY_CONTACT.primaryPhoneRaw, payload, referenceId);

    const record: SubmittedInquiry = {
      ...payload,
      referenceId,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      whatsappUrl,
    };

    setSubmittedList((prev) => [record, ...prev]);
    setFullName('');
    setPhone('');
    setNotes('');
  };

  return (
    <section
      id="booking-desk"
      aria-labelledby="booking-desk-heading"
      className="py-16 lg:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 space-y-2">
          <p className="text-xs font-semibold text-sky-700">
            {lang === 'en' ? 'Instant Booking & Date-Change Desk' : 'তাৎক্ষণিক বুকিং ও তারিখ পরিবর্তন ডেস্ক'}
          </p>
          <h2
            id="booking-desk-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
          >
            {lang === 'en'
              ? 'Request Fare Quotes, Modify Ticket Dates, or Apply for Work Visas'
              : 'বিমানের টিকিট বুকিং, তারিখ পরিবর্তন অথবা ওয়ার্ক ভিসার আবেদন করুন'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {lang === 'en'
              ? 'Select your service below to generate an official agency reference ID and connect directly with our Nayapaltan & Shariatpur ticketing specialists.'
              : 'নিচের ফর্মটি পূরণ করে তাৎক্ষণিক রেফারেন্স নম্বর সংগ্রহ করুন এবং সরাসরি আমাদের হোয়াটসঅ্যাপ ডেস্কে পাঠিয়ে দিন।'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Form Column */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
            {/* Segmented Service Selector */}
            <div
              role="tablist"
              aria-label="Select travel service type"
              className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-lg bg-slate-200/80 mb-6"
            >
              {serviceTabs.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeService === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      onServiceChange(tab.id);
                      setErrors({});
                      if (tab.id === 'work-visa' && prefilledDestination.includes('→')) {
                        onDestinationChange('Laos — Packaging / Construction (400 USD)');
                      } else if (tab.id !== 'work-visa' && !prefilledDestination.includes('→')) {
                        onDestinationChange(POPULAR_ROUTES[0].labelEn);
                      }
                    }}
                    className={`flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{lang === 'en' ? tab.labelEn : tab.labelBn}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="passenger-name"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {lang === 'en' ? 'Passenger / Applicant Name *' : 'যাত্রী / আবেদনকারীর নাম *'}
                  </label>
                  <input
                    id="passenger-name"
                    name="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g. Md. Shahin Alam' : 'যেমন: মোঃ শাহীন আলম'}
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="passenger-phone"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {lang === 'en' ? 'Mobile / WhatsApp Number *' : 'মোবাইল / হোয়াটসঅ্যাপ নম্বর *'}
                  </label>
                  <input
                    id="passenger-phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600 tabular-nums"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                <div className="sm:col-span-6">
                  <label
                    htmlFor="destination-route"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {activeService === 'work-visa'
                      ? lang === 'en'
                        ? 'Target Visa Package *'
                        : 'কাঙ্ক্ষিত ওয়ার্ক ভিসা প্যাকেজ *'
                      : lang === 'en'
                        ? 'Route or Destination *'
                        : 'গন্তব্য বা রুট *'}
                  </label>
                  {activeService === 'work-visa' ? (
                    <select
                      id="destination-route"
                      value={prefilledDestination}
                      onChange={(e) => onDestinationChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
                    >
                      <option value="Laos — Packaging / Construction (400 USD)">
                        Laos — Packaging / Construction (400 USD)
                      </option>
                      <option value="Vietnam — Factory / Construction (45,000 BDT)">
                        Vietnam — Factory / Construction (45,000 BDT)
                      </option>
                      <option value="Malaysia 2026 — BMET & Document Processing">
                        Malaysia 2026 — BMET & Document Processing
                      </option>
                    </select>
                  ) : (
                    <select
                      id="destination-route"
                      value={prefilledDestination}
                      onChange={(e) => onDestinationChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
                    >
                      {POPULAR_ROUTES.map((route) => (
                        <option key={route.code} value={route.labelEn}>
                          {lang === 'en' ? route.labelEn : route.labelBn}
                        </option>
                      ))}
                    </select>
                  )}
                  {errors.routeOrCountry && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.routeOrCountry}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="preferred-date"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {activeService === 'date-change'
                      ? lang === 'en'
                        ? 'New Flight Date *'
                        : 'পরিবর্তিত নতুন তারিখ *'
                      : lang === 'en'
                        ? 'Preferred Date *'
                        : 'ভ্রমণের সম্ভাব্য তারিখ *'}
                  </label>
                  <input
                    id="preferred-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    aria-invalid={Boolean(errors.preferredDate)}
                    className="w-full px-3 py-2.5 text-sm font-mono rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 tabular-nums"
                  />
                  {errors.preferredDate && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="passenger-count"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {lang === 'en' ? 'Persons' : 'যাত্রী সংখ্যা'}
                  </label>
                  <input
                    id="passenger-count"
                    type="number"
                    min={1}
                    max={25}
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    aria-invalid={Boolean(errors.passengers)}
                    className="w-full px-3 py-2.5 text-sm font-mono rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600 tabular-nums"
                  />
                  {errors.passengers && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.passengers}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  {activeService === 'date-change'
                    ? lang === 'en'
                      ? 'Airline Name & Existing PNR / Ticket Details (Optional)'
                      : 'এয়ারলাইন্সের নাম ও বর্তমান টিকিট / PNR তথ্য (ঐচ্ছিক)'
                    : lang === 'en'
                      ? 'Preferred Airline or Additional Notes (Optional)'
                      : 'পছন্দের এয়ারলাইন্স বা অতিরিক্ত তথ্য (ঐচ্ছিক)'}
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    activeService === 'date-change'
                      ? 'e.g. Saudia Airlines PNR, need to extend return date by 30 days'
                      : 'e.g. Emirates or Qatar Airways economy baggage 40kg'
                  }
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-500">
                  {lang === 'en'
                    ? 'Direct desk response via phone or WhatsApp · Zero hidden booking fees'
                    : 'সরাসরি ফোন বা হোয়াটসঅ্যাপে দ্রুত কনফার্মেশন'}
                </p>
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                >
                  {lang === 'en' ? 'Submit Booking Request' : 'বুকিং রিকোয়েস্ট জমা দিন'}
                </button>
              </div>
            </form>
          </div>

          {/* Live Session Confirmation & Direct Desk Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-display text-base font-bold text-slate-950">
                  {lang === 'en' ? 'Your Session Requests' : 'আপনার জমাকৃত রিকোয়েস্টসমূহ'}
                </h3>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {submittedList.length} {lang === 'en' ? 'logged' : 'টি জমা হয়েছে'}
                </span>
              </div>

              {submittedList.length === 0 ? (
                <div className="py-6 text-sm text-slate-600 space-y-2">
                  <p className="font-medium text-slate-800">
                    {lang === 'en'
                      ? 'No booking requests submitted in this session yet.'
                      : 'এখনো কোনো বুকিং রিকোয়েস্ট জমা দেওয়া হয়নি।'}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {lang === 'en'
                      ? 'Submit the form to receive an instant STA reference code and a pre-filled WhatsApp ticket message for 01789-999910.'
                      : 'বাম পাশের ফর্মটি পূরণ করে জমা দিলে তাৎক্ষণিক রেফারেন্স কোড ও সরাসরি হোয়াটসঅ্যাপ মেসেজ লিংক তৈরি হবে।'}
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-slate-100 space-y-4">
                  {submittedList.map((item) => (
                    <li key={item.referenceId} className="pt-3 first:pt-0 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span className="font-mono tabular-nums">{item.referenceId}</span>
                        </div>
                        <span className="text-xs font-mono text-slate-400 tabular-nums">
                          {item.submittedAt}
                        </span>
                      </div>

                      <div className="text-xs text-slate-700 space-y-1">
                        <p className="font-semibold text-slate-900">
                          {item.fullName} · <span className="font-mono tabular-nums">{item.phone}</span>
                        </p>
                        <p>
                          {item.routeOrCountry} ·{' '}
                          <span className="font-mono tabular-nums">{item.preferredDate}</span> ·{' '}
                          <span className="font-mono tabular-nums">{item.passengers}</span>{' '}
                          {item.passengers === 1 ? 'traveler' : 'travelers'}
                        </p>
                      </div>

                      <a
                        href={item.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-4"
                      >
                        <span>
                          {lang === 'en'
                            ? 'Send Reference via WhatsApp (01789-999910)'
                            : 'হোয়াটসঅ্যাপে পাঠান (01789-999910)'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Direct Ticketing & Visa Hotlines Summary */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-900">
                {lang === 'en' ? 'Urgent Ticketing & Date-Change Hotlines' : 'জরুরী টিকিট ও ভিসা হটলাইন'}
              </h3>
              <div className="space-y-2 text-sm text-slate-700">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">{lang === 'en' ? 'Air Ticket & WhatsApp' : 'এয়ার টিকিট ও হোয়াটসঅ্যাপ'}</span>
                  <a
                    href={`tel:${AGENCY_CONTACT.primaryPhoneRaw}`}
                    className="font-mono font-semibold text-slate-950 hover:text-sky-700 tabular-nums"
                  >
                    01789-999910
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">{lang === 'en' ? 'Reservation Desk' : 'রিজার্ভেশন ডেস্ক'}</span>
                  <a
                    href={`tel:${AGENCY_CONTACT.secondaryPhoneRaw}`}
                    className="font-mono font-semibold text-slate-950 hover:text-sky-700 tabular-nums"
                  >
                    +880 9611-081754
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">{lang === 'en' ? 'Overseas Work Visa Desk' : 'ওয়ার্ক পারমিট ভিসা ডেস্ক'}</span>
                  <a
                    href={`tel:${AGENCY_CONTACT.visaDeskPhoneRaw}`}
                    className="font-mono font-semibold text-slate-950 hover:text-sky-700 tabular-nums"
                  >
                    01822-722217
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
