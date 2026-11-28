'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Check, RotateCcw, ArrowRight } from 'lucide-react';
import {
  MALAYSIA_2026_CHECKLIST,
  VISA_PACKAGES,
  type Language,
} from '@/lib/agency-data';
import {
  calculateChecklistProgress,
  estimateMonthlyEarnings,
} from '@/lib/travel-logic';

interface WorkVisaSectionProps {
  lang: Language;
  onApplyVisa: (packageLabel: string) => void;
}

export default function WorkVisaSection({ lang, onApplyVisa }: WorkVisaSectionProps) {
  const [dailyOtHours, setDailyOtHours] = useState<number>(2);
  const [checkedIds, setCheckedIds] = useState<string[]>([
    'passport',
    'photos',
    'age',
  ]);

  const progress = calculateChecklistProgress(MALAYSIA_2026_CHECKLIST, checkedIds);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const checkAll = () => {
    setCheckedIds(MALAYSIA_2026_CHECKLIST.map((item) => item.id));
  };

  const resetChecklist = () => {
    setCheckedIds([]);
  };

  return (
    <div className="bg-white">
      {/* Part A: Laos & Vietnam Urgent Work Permit Packages */}
      <section
        id="work-visas"
        aria-labelledby="work-visas-heading"
        className="py-16 lg:py-24 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-sky-700">
                {lang === 'en'
                  ? 'Overseas Employment · STR International (R.L. 2599)'
                  : 'জরুরী নিয়োগ বিজ্ঞপ্তি · এস টি আর ইন্টারন্যাশনাল (আর. এল. ২৫৯৯)'}
              </p>
              <h2
                id="work-visas-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
              >
                {lang === 'en'
                  ? 'Active Work Permit Recruitment: Laos & Vietnam'
                  : 'লাউস ও ভিয়েতনাম ওয়ার্ক পারমিট ভিসায় জরুরী নিয়োগ'}
              </h2>
              <p className="text-base text-slate-600">
                {lang === 'en'
                  ? 'Transparent salary terms, 9-hour standard shifts plus daily overtime, and verified documentation processing at our Nayapaltan, Dhaka trade center office.'
                  : 'সুনির্দিষ্ট বেতন কাঠামো, ৯ ঘণ্টা ডিউটি + ওভারটাইম সুবিধা এবং আমাদের নয়াপল্টন অফিসের মাধ্যমে শতভাগ যাচাইকৃত ভিসা প্রসেসিং।'}
              </p>
            </div>

            {/* Interactive Overtime Estimator Control */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 space-y-2 shrink-0">
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className="font-semibold text-slate-700">
                  {lang === 'en' ? 'Estimate Monthly Pay with Daily OT:' : 'দৈনিক ওভারটাইম সহ সম্ভাব্য মাসিক আয় হিসাব:'}
                </span>
                <span className="font-mono font-semibold text-sky-700 tabular-nums">
                  +{dailyOtHours}h OT / day
                </span>
              </div>
              <div
                role="group"
                aria-label="Select daily overtime hours"
                className="flex items-center gap-1.5"
              >
                {[0, 1, 2, 3, 4].map((hours) => (
                  <button
                    key={hours}
                    type="button"
                    onClick={() => setDailyOtHours(hours)}
                    aria-pressed={dailyOtHours === hours}
                    className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                      dailyOtHours === hours
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {hours === 0 ? 'Base (0h)' : `+${hours}h OT`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {VISA_PACKAGES.map((pkg) => {
              const earnings = estimateMonthlyEarnings(pkg, dailyOtHours);
              const packageLabel =
                pkg.id === 'laos'
                  ? 'Laos — Packaging / Construction (400 USD)'
                  : 'Vietnam — Factory / Construction (45,000 BDT)';

              return (
                <article
                  key={pkg.id}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                    <div className="sm:col-span-7 space-y-4">
                      <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold text-sky-700">
                          {lang === 'en' ? pkg.visaType.en : pkg.visaType.bn}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{pkg.rlNumber}</span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-slate-950">
                        {lang === 'en' ? pkg.country.en : pkg.country.bn}
                      </h3>

                      <div className="space-y-2 text-sm text-slate-700 pt-1">
                        <div>
                          <span className="text-slate-500">
                            {lang === 'en' ? 'Positions: ' : 'পদের নাম: '}
                          </span>
                          <span className="font-semibold text-slate-900">
                            {pkg.roles.map((r) => (lang === 'en' ? r.en : r.bn)).join(' / ')}
                          </span>
                        </div>

                        <div>
                          <span className="text-slate-500">
                            {lang === 'en' ? 'Base Salary: ' : 'মূল বেতন: '}
                          </span>
                          <span className="font-mono font-semibold text-slate-950 tabular-nums">
                            {lang === 'en' ? pkg.baseSalaryDisplay.en : pkg.baseSalaryDisplay.bn}
                          </span>
                        </div>

                        <div>
                          <span className="text-slate-500">
                            {lang === 'en' ? 'Working Hours: ' : 'কর্মঘণ্টা: '}
                          </span>
                          <span className="font-medium text-slate-900">
                            {lang === 'en' ? pkg.dutyHours.en : pkg.dutyHours.bn}
                          </span>
                        </div>

                        <div>
                          <span className="text-slate-500">
                            {lang === 'en' ? 'Food & Stay: ' : 'থাকা ও খাওয়া: '}
                          </span>
                          <span className="font-medium text-slate-900">
                            {lang === 'en'
                              ? pkg.accommodationFood.en
                              : pkg.accommodationFood.bn}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-5 relative rounded-lg overflow-hidden bg-slate-100 border border-slate-200/70 aspect-square w-full">
                      <Image
                        src={pkg.posterSrc}
                        alt={pkg.posterAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 240px"
                        referrerPolicy="no-referrer"
                        className="object-contain p-1"
                      />
                    </div>
                  </div>

                  {/* Dynamic Estimated Total Strip + Apply CTA */}
                  <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-xs text-slate-500">
                        {lang === 'en'
                          ? `Est. Monthly Total (${dailyOtHours}h daily OT)`
                          : `সম্ভাব্য মাসিক মোট আয় (${dailyOtHours} ঘণ্টা ওটি সহ)`}
                      </div>
                      <div className="font-mono text-lg font-bold text-slate-950 tabular-nums">
                        {earnings.totalMonthlyBDT.toLocaleString()} BDT{' '}
                        <span className="text-xs font-normal text-slate-500">
                          (~${earnings.usdEquivalent} USD)
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onApplyVisa(packageLabel)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>
                        {lang === 'en'
                          ? `Apply for ${pkg.id === 'laos' ? 'Laos' : 'Vietnam'}`
                          : 'আবেদন করুন'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Part B: Malaysia 2026 Pre-Medical & BMET Document Readiness Checklist */}
      <section
        id="malaysia-2026"
        aria-labelledby="malaysia-heading"
        className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold text-sky-700">
                {lang === 'en'
                  ? 'Malaysia 2026 Passenger Preparation Guide'
                  : 'মালয়েশিয়াগামী যাত্রীদের জন্য প্রয়োজনীয় কাগজপত্র ২০২৬'}
              </p>
              <h2
                id="malaysia-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
              >
                {lang === 'en'
                  ? 'Interactive Pre-Medical & BMET Document Checklist'
                  : 'মেডিকেল করার পূর্বে প্রয়োজনীয় ৮টি কাগজপত্রের চেকলিস্ট'}
              </h2>
              <p className="text-base text-slate-600">
                {lang === 'en'
                  ? 'Check off your prepared documents below before scheduling your medical examination. Remember: BMET registration cannot be completed without matching bank and nominee records.'
                  : 'মেডিকেল করার পূর্বে আপনার কোন কোন কাগজপত্র প্রস্তুত রয়েছে তা নিচের তালিকায় টিক দিয়ে যাচাই করুন। মনে রাখবেন: BMET রেজিস্ট্রেশন ছাড়া মেডিকেল সম্পন্ন হবে না।'}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={checkAll}
                className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {lang === 'en' ? 'Mark All Ready' : 'সবগুলো নির্বাচন করুন'}
              </button>
              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-950 bg-white border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Reset' : 'রিসেট'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8-Step Interactive Checklist */}
            <div className="lg:col-span-8 space-y-6">
              {/* Readiness Progress Header */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-semibold text-slate-900">
                    {progress.readyForMedical
                      ? lang === 'en'
                        ? 'All 8 Pre-Medical Documents Verified — Ready for Medical Exam'
                        : '৮টি ধাপই সম্পন্ন — আপনি মেডিকেল পরীক্ষার জন্য প্রস্তুত!'
                      : lang === 'en'
                        ? `Document Readiness: ${progress.completedCount} of ${progress.totalCount} Completed`
                        : `কাগজপত্র প্রস্তুতি: ${progress.totalCount} টির মধ্যে ${progress.completedCount} টি সম্পন্ন`}
                  </div>
                  <span className="font-mono text-sm font-bold text-sky-700 tabular-nums">
                    {progress.percentage}%
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-valuenow={progress.percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Malaysia 2026 document readiness percentage"
                  className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden"
                >
                  <div
                    className={`h-full transition-transform duration-200 origin-left ${
                      progress.readyForMedical ? 'bg-emerald-600' : 'bg-sky-600'
                    }`}
                    style={{ width: `${progress.percentage}%` }}
                  />
                </div>
              </div>

              {/* 8 Checklist Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MALAYSIA_2026_CHECKLIST.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      htmlFor={`check-${item.id}`}
                      className={`rounded-xl border p-4 cursor-pointer transition-colors flex items-start gap-3.5 ${
                        isChecked
                          ? 'border-sky-600 bg-white'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <input
                        id={`check-${item.id}`}
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleItem(item.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-sky-600 border-sky-600 text-white'
                            : 'bg-slate-50 border-slate-300 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>

                      <div className="space-y-1">
                        <div className="text-xs font-mono text-slate-400 tabular-nums">
                          Step {item.stepNumber}
                          {item.criticalPreBmet ? ' · Mandatory Pre-BMET' : ''}
                        </div>
                        <div className="text-sm font-bold text-slate-950">
                          {lang === 'en' ? item.title.en : item.title.bn}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {lang === 'en' ? item.description.en : item.description.bn}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Sub-Requirements Breakdown (BMET, Nominee, Bank) */}
              <div className="rounded-xl border border-slate-200 bg-white p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <h3 className="font-display text-sm font-bold text-slate-950">
                    {lang === 'en' ? 'BMET Registration Papers' : 'BMET করার জন্য যা লাগবে'}
                  </h3>
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li>1. {lang === 'en' ? 'Original Passport Copy' : 'পাসপোর্ট কপি'}</li>
                    <li>2. {lang === 'en' ? 'NID or Birth Certificate Copy' : 'ভোটার আইডি / জন্মনিবন্ধন কপি'}</li>
                    <li>3. {lang === 'en' ? '2 Copies Matte Studio Photos' : 'ছবি ২ কপি (ম্যাট পেপারে প্রিন্ট)'}</li>
                    <li>4. {lang === 'en' ? 'Active Passenger Mobile SIM' : 'যাত্রীর সক্রিয় মোবাইল নম্বর'}</li>
                    <li>5. {lang === 'en' ? 'Destination Set to Malaysia + Bank Info' : 'অনলাইনে মালয়েশিয়া সিলেক্ট ও ব্যাংক তথ্য'}</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-sm font-bold text-slate-950">
                    {lang === 'en' ? 'Nominee Details Required' : 'নমিনির তথ্যের জন্য যা লাগবে'}
                  </h3>
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li>1. {lang === 'en' ? 'Nominee Full Name (Mother/Sibling/Spouse)' : 'নমিনির নাম (মা/ভাই/বোন/স্ত্রী)'}</li>
                    <li>2. {lang === 'en' ? 'Nominee Permanent Address' : 'নমিনির ঠিকানা'}</li>
                    <li>3. {lang === 'en' ? 'Nominee Active Mobile Number' : 'নমিনির মোবাইল নম্বর'}</li>
                    <li>4. {lang === 'en' ? 'Exact Relationship & NID Copy' : 'নমিনির সাথে সম্পর্ক ও আইডি কপি'}</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-sm font-bold text-slate-950">
                    {lang === 'en' ? 'Bank Account Details' : 'ব্যাংকের তথ্যের জন্য যা লাগবে'}
                  </h3>
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li>1. {lang === 'en' ? 'Bank Name' : 'ব্যাংকের নাম'}</li>
                    <li>2. {lang === 'en' ? 'Account Holder Name (Match Passport)' : 'হিসাবধারীর নাম (পাসপোর্ট অনুযায়ী)'}</li>
                    <li>3. {lang === 'en' ? 'Bank Branch Name' : 'ব্যাংকের শাখার নাম'}</li>
                    <li>4. {lang === 'en' ? 'Full Bank Account Number' : 'ব্যাংক অ্যাকাউন্ট নম্বর'}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Column: Official Malaysia 2026 Poster + Help CTA */}
            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-3">
                <div className="relative rounded-lg overflow-hidden bg-slate-100 aspect-[2/3] w-full">
                  <Image
                    src="/assets/aistudio/797974402_122321040620194795_6758937384840083982_n_e624bb89.jpg"
                    alt="Official Malaysia 2026 Pre-Medical and BMET Document Checklist Poster"
                    fill
                    sizes="(max-width: 1024px) 100vw, 380px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <div className="px-2 pb-2 space-y-3">
                  <p className="text-xs text-slate-600">
                    {lang === 'en'
                      ? 'Need assistance verifying your passport, BMET registration, or Malaysia file?'
                      : 'মালয়েশিয়া ২০২৬ ফাইল প্রসেসিং বা BMET রেজিস্ট্রেশনে সহায়তা প্রয়োজন?'}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onApplyVisa('Malaysia 2026 — BMET & Document Processing')
                    }
                    className="w-full py-2.5 px-4 text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {lang === 'en'
                      ? 'Book Malaysia Document Consultation'
                      : 'মালয়েশিয়া ফাইল পরামর্শ বুক করুন'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
