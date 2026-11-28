export type Language = 'en' | 'bn';

export interface LocalizedText {
  en: string;
  bn: string;
}

export interface VisaPackage {
  id: 'laos' | 'vietnam';
  country: LocalizedText;
  flagCode: string;
  visaType: LocalizedText;
  partnerAgency: LocalizedText;
  rlNumber: string;
  roles: LocalizedText[];
  baseSalaryAmount: number;
  baseSalaryCurrency: 'USD' | 'BDT';
  baseSalaryDisplay: LocalizedText;
  dutyHours: LocalizedText;
  accommodationFood: LocalizedText;
  posterSrc: string;
  posterAlt: string;
  overtimeHourlyRateBDT: number;
}

export interface MalaysiaChecklistItem {
  id: string;
  stepNumber: string;
  title: LocalizedText;
  description: LocalizedText;
  criticalPreBmet: boolean;
}

export interface AgencyPoster {
  id: string;
  category: 'ticketing' | 'work-visa' | 'malaysia-guide' | 'brand';
  title: LocalizedText;
  subtitle: LocalizedText;
  src: string;
  width: number;
  height: number;
}

export const AGENCY_CONTACT = {
  brandName: "Shariatpur Tour's & Travel Agency",
  brandShort: 'Shariatpur Tours & Travel',
  brandBn: 'শরীয়তপুর ট্যুরস অ্যান্ড ট্রাভেল এজেন্সি',
  tagline: {
    en: 'Your Trusted Travel Partner — Domestic & International Flights, Date Changes, and Verified Work Permits.',
    bn: 'আপনার যাত্রাপথের বিশ্বস্ত সঙ্গী — অভ্যন্তরীণ ও আন্তর্জাতিক এয়ার টিকিট, তারিখ পরিবর্তন এবং ভিসা প্রসেসিং।',
  },
  primaryPhone: '+880 1789-999910',
  primaryPhoneRaw: '8801789999910',
  primaryPhoneLocal: '01789-999910',
  secondaryPhone: '+880 9611-081754',
  secondaryPhoneRaw: '+8809611081754',
  visaDeskPhone: '01822-722217',
  visaDeskPhoneRaw: '+8801822722217',
  primaryEmail: 'shariatpurtravelagency@gmail.com',
  secondaryEmail: 'mdshahin999910@gmail.com',
  dhakaAddress: {
    en: 'AB-3, Nurjahan Trade Center, 40/1-A Nayapaltan, VIP Road, Dhaka-1000',
    bn: 'এবি-৩ নুরজাহান ট্রেড সেন্টার, ৪০/১ এ নয়াপল্টন, ভি আই পি রোড, ঢাকা-১০০০',
  },
  recruitingPartner: {
    en: 'In association with STR International (Govt. Approved R.L. 2599)',
    bn: 'সহযোগিতায়: এস টি আর ইন্টারন্যাশনাল (আর. এল. ২৫৯৯)',
  },
  logoSrc: '/assets/aistudio/426473467_2496898777136385_2156787064428725218_n_fa45bd2a.jpg',
  coverBannerSrc: '/assets/aistudio/927574726_122335926476194795_8792713127876145788_n_f1058da4.jpg',
  familyFlightBannerSrc: '/assets/aistudio/662338083_122297984810194795_2990865288535198933_n_6a3c2176.jpg',
  airlinesPosterSrc: '/assets/aistudio/913541364_122335420232194795_3942415133429051589_n_cdf8d0b5.jpg',
  holidayBannerSrc: '/assets/aistudio/488887196_2848838758609050_6337915403738185814_n_80548f00.jpg',
};

export const PARTNER_AIRLINES: string[] = [
  'Biman Bangladesh Airlines',
  'Emirates',
  'Qatar Airways',
  'Singapore Airlines',
  'US-Bangla Airlines',
  'Saudia Airlines',
  'Turkish Airlines',
  'Malaysia Airlines',
  'Thai Airways',
  'Kuwait Airways',
  'flydubai',
  'IndiGo',
  'Air India',
  'Oman Air',
];

export const POPULAR_ROUTES = [
  { code: 'DAC-KUL', labelEn: 'Dhaka (DAC) → Kuala Lumpur (KUL)', labelBn: 'ঢাকা → কুয়ালালামপুর (মালয়েশিয়া)' },
  { code: 'DAC-DXB', labelEn: 'Dhaka (DAC) → Dubai (DXB)', labelBn: 'ঢাকা → দুবাই (সংযুক্ত আরব আমিরাত)' },
  { code: 'DAC-JED', labelEn: 'Dhaka (DAC) → Jeddah / Riyadh (SAU)', labelBn: 'ঢাকা → জেদ্দা / রিয়াদ (সৌদি আরব)' },
  { code: 'DAC-VTE', labelEn: 'Dhaka (DAC) → Vientiane (Laos)', labelBn: 'ঢাকা → ভিয়েনতিয়েন (লাউস)' },
  { code: 'DAC-HAN', labelEn: 'Dhaka (DAC) → Hanoi / Ho Chi Minh (Vietnam)', labelBn: 'ঢাকা → ভিয়েতনাম' },
  { code: 'DAC-LHR', labelEn: 'Dhaka (DAC) → London (LHR)', labelBn: 'ঢাকা → লন্ডন (যুক্তরাজ্য)' },
  { code: 'DAC-JFK', labelEn: 'Dhaka (DAC) → New York (JFK)', labelBn: 'ঢাকা → নিউ ইয়র্ক (যুক্তরাষ্ট্র)' },
  { code: 'DAC-CCU', labelEn: 'Dhaka (DAC) → Kolkata / Domestic BD', labelBn: 'ঢাকা → কলকাতা / অভ্যন্তরীণ রুট' },
];

export const VISA_PACKAGES: VisaPackage[] = [
  {
    id: 'laos',
    country: { en: 'Laos Urgent Recruitment', bn: 'লাউসে জরুরী নিয়োগ বিজ্ঞপ্তি' },
    flagCode: 'LA',
    visaType: { en: 'Company Work Permit Visa', bn: 'কোম্পানি ওয়ার্ক পারমিট ভিসা' },
    partnerAgency: { en: 'STR International (R.L. 2599)', bn: 'এস টি আর ইন্টারন্যাশনাল (আর. এল. ২৫৯৯)' },
    rlNumber: 'R.L. 2599',
    roles: [
      { en: 'Packaging Factory Worker', bn: 'প্যাকেজিং ফ্যাক্টরি ওয়ার্কার' },
      { en: 'Construction Worker', bn: 'কনস্ট্রাকশন ওয়ার্কার' },
    ],
    baseSalaryAmount: 400,
    baseSalaryCurrency: 'USD',
    baseSalaryDisplay: { en: '400 USD / Month (~48,000 BDT)', bn: '৪০০ USD / মাস (~৪৮,০০০ টাকা)' },
    dutyHours: { en: '9 Hours Daily + Overtime', bn: 'ডিউটি: ৯ ঘন্টা + ওটি' },
    accommodationFood: { en: 'Provided by Company (Free Food & Accommodation)', bn: 'থাকা ও খাওয়া: কোম্পানী বহন করবে' },
    posterSrc: '/assets/aistudio/592452903_122276427302194795_2506774802324798390_n_16e74ad8.jpg',
    posterAlt: 'Laos Urgent Work Permit Recruitment Notice - Packaging Factory and Construction Worker',
    overtimeHourlyRateBDT: 260,
  },
  {
    id: 'vietnam',
    country: { en: 'Vietnam Work Permit Visa', bn: 'ভিয়েতনাম জরুরী নিয়োগ বিজ্ঞপ্তি' },
    flagCode: 'VN',
    visaType: { en: 'Verified Work Permit Visa', bn: 'ওয়ার্ক পারমিট ভিসা' },
    partnerAgency: { en: 'STR International (R.L. 2599)', bn: 'এস টি আর ইন্টারন্যাশনাল (আর. এল. ২৫৯৯)' },
    rlNumber: 'R.L. 2599',
    roles: [
      { en: 'Factory Worker', bn: 'ফ্যাক্টরি ওয়ার্কার' },
      { en: 'Construction Worker', bn: 'কনস্ট্রাকশন ওয়ার্কার' },
    ],
    baseSalaryAmount: 45000,
    baseSalaryCurrency: 'BDT',
    baseSalaryDisplay: { en: '45,000 BDT / Month', bn: 'বেতন: ৪৫,০০০ টাকা / মাস' },
    dutyHours: { en: '9 Hours Daily + Overtime', bn: 'ডিউটি: ৯ ঘন্টা + ওটি' },
    accommodationFood: { en: 'Standard Company Arrangement & OT Facility', bn: 'কোম্পানি সুবিধা ও ওভারটাইম' },
    posterSrc: '/assets/aistudio/592087080_122276427338194795_6574381689997120510_n_c5b55b67.jpg',
    posterAlt: 'Vietnam Work Permit Visa Recruitment Notice - Factory and Construction Worker',
    overtimeHourlyRateBDT: 240,
  },
];

export const MALAYSIA_2026_CHECKLIST: MalaysiaChecklistItem[] = [
  {
    id: 'passport',
    stepNumber: '01',
    title: { en: 'Original Passport (24+ Months Validity)', bn: 'অরিজিনাল পাসপোর্ট (কমপক্ষে ২৪ মাস মেয়াদ)' },
    description: {
      en: 'Passport must have at least 24 months validity remaining. Renew immediately if validity is below 2 years.',
      bn: 'পাসপোর্টের মেয়াদ কমপক্ষে ২৪ মাস থাকতে হবে। ২ বছরের কম মেয়াদ থাকলে দ্রুত পাসপোর্ট রিনিউ করে নিন।',
    },
    criticalPreBmet: true,
  },
  {
    id: 'photos',
    stepNumber: '02',
    title: { en: '6 Copies Studio Photos (35x45mm Matte)', bn: 'ছবি (৩৫x৪৫ সাইজ, সাদা ব্যাকগ্রাউন্ড, ম্যাট পেপার)' },
    description: {
      en: '6 copies of 35x45mm passport-size photos on a pure white background printed on matte paper from a professional studio.',
      bn: 'পাসপোর্ট সাইজ ৩৫/৪৫ সাইজের সাদা ব্যাকগ্রাউন্ডের ৬ কপি ছবি ভালো স্টুডিও থেকে ম্যাট পেপারে প্রিন্ট করতে হবে।',
    },
    criticalPreBmet: true,
  },
  {
    id: 'age',
    stepNumber: '03',
    title: { en: 'Age Eligibility Verification (18–45 Years)', bn: 'বয়সসীমা যাচাই (১৮ থেকে ৪৫ বছর)' },
    description: {
      en: 'Standard age bracket for Malaysia-bound workers is 18 to 45 years (specific employer limits may vary by sector).',
      bn: 'মালয়েশিয়াগামী যাত্রীদের বয়সসীমা ১৮ থেকে ৪৫ বছর (কোম্পানি ও কাজের ধরন ভেদে কিছুটা ভিন্ন হতে পারে)।',
    },
    criticalPreBmet: false,
  },
  {
    id: 'bank-account',
    stepNumber: '04',
    title: { en: 'Personal Bank Account (Matching Passport)', bn: 'নিজস্ব ব্যাংক অ্যাকাউন্ট (পাসপোর্টের তথ্যের সাথে মিল)' },
    description: {
      en: 'Mandatory personal bank account in the passenger’s name where spelling and details match the passport.',
      bn: 'যাত্রীর নিজস্ব ব্যাংক অ্যাকাউন্ট থাকা বাধ্যতামূলক এবং পাসপোর্টের তথ্যের সাথে ব্যাংক অ্যাকাউন্টের তথ্য হুবহু মিল থাকতে হবে।',
    },
    criticalPreBmet: true,
  },
  {
    id: 'bank-nominee',
    stepNumber: '05',
    title: { en: 'Bank Nominee Information & ID', bn: 'ব্যাংকের নমিনি তথ্য (মা/ভাই/বোন/স্ত্রী)' },
    description: {
      en: 'Complete nominee details (Name, Address, Mobile Number, Relationship) for Mother, Brother, Sister, or Spouse.',
      bn: 'ব্যাংকের নমিনি তথ্য দেওয়া বাধ্যতামূলক (নমিনির নাম, ঠিকানা, মোবাইল নম্বর এবং যাত্রীর সাথে সম্পর্ক)।',
    },
    criticalPreBmet: true,
  },
  {
    id: 'nid-birth',
    stepNumber: '06',
    title: { en: 'NID / Birth Certificate + Parents’ NID Copies', bn: 'ভোটার আইডি/জন্মনিবন্ধন ও পিতা-মাতার আইডি কপি' },
    description: {
      en: 'Photocopy of passenger’s Voter ID (NID) or Birth Registration, plus photocopies of both father’s and mother’s NID cards.',
      bn: 'যাত্রীর নিজের ভোটার আইডি কার্ড/জন্মনিবন্ধনের ফটোকপি এবং বাবা-মায়ের ভোটার আইডি কার্ডের ফটোকপি লাগবে।',
    },
    criticalPreBmet: true,
  },
  {
    id: 'mobile-numbers',
    stepNumber: '07',
    title: { en: 'Active Personal SIM + 3 Family Numbers', bn: 'সক্রিয় মোবাইল নম্বর ও পরিবারের ৩টি নম্বর' },
    description: {
      en: 'Passenger’s own active mobile SIM (must stay active until flight) plus 3 active family contact numbers.',
      bn: 'যাত্রীর নিজের সক্রিয় মোবাইল নম্বর (ফ্লাইটের পূর্ববর্তী সময় পর্যন্ত সক্রিয় রাখতে হবে) এবং পরিবারের ৩টি মোবাইল নম্বর।',
    },
    criticalPreBmet: true,
  },
  {
    id: 'bmet',
    stepNumber: '08',
    title: { en: 'BMET Registration (Before Medical Exam)', bn: 'BMET রেজিস্ট্রেশন (মেডিকেল করার পূর্বে বাধ্যতামূলক)' },
    description: {
      en: 'Complete BMET registration with Malaysia selected as destination before scheduling medical checkup. Medical cannot proceed without BMET.',
      bn: 'মেডিকেল করার পূর্বে নিজ জেলার কর্মসংস্থান অফিস বা নিকটস্থ কেন্দ্রে মালয়েশিয়া সিলেক্ট করে BMET রেজিস্ট্রেশন সম্পন্ন করা বাধ্যতামূলক।',
    },
    criticalPreBmet: true,
  },
];

export const OFFICIAL_POSTERS: AgencyPoster[] = [
  {
    id: 'cover-world',
    category: 'brand',
    title: { en: 'Explore the World With Us — Official Agency Banner', bn: 'শরীয়তপুর ট্যুরস অ্যান্ড ট্রাভেল — অফিসিয়াল ব্যানার' },
    subtitle: { en: 'Air Ticket · Hotel · Holiday Package · Visa Assistance · Tour Package', bn: 'এয়ার টিকিট · হোটেল বুকিং · হলিডে প্যাকেজ · ভিসা সহায়তা' },
    src: '/assets/aistudio/927574726_122335926476194795_8792713127876145788_n_f1058da4.jpg',
    width: 1600,
    height: 600,
  },
  {
    id: 'airlines-all',
    category: 'ticketing',
    title: { en: 'All Airlines Ticket Booking & Date Change Desk', bn: 'যেকোনো এয়ারলাইন্সের টিকিট বুকিং ও তারিখ পরিবর্তন' },
    subtitle: { en: 'Emirates · Qatar · Singapore · Saudia · Biman · US-Bangla · Turkish', bn: 'আন্তর্জাতিক ও অভ্যন্তরীণ সব ধরনের ভ্রমণসেবা চালু রয়েছে' },
    src: '/assets/aistudio/913541364_122335420232194795_3942415133429051589_n_cdf8d0b5.jpg',
    width: 1200,
    height: 1300,
  },
  {
    id: 'family-ticket',
    category: 'ticketing',
    title: { en: 'Domestic & International Ticket Validity Extension', bn: 'টিকিটের মেয়াদ কমানো বা বাড়ানো ও বিশ্বস্ত টিকিট সেবা' },
    subtitle: { en: 'Dhaka · London · Dubai · New York · Kolkata', bn: 'দেশের ভেতরে ও বাইরে যেকোনো দেশের এয়ার টিকিট বুকিং' },
    src: '/assets/aistudio/662338083_122297984810194795_2990865288535198933_n_6a3c2176.jpg',
    width: 1600,
    height: 800,
  },
  {
    id: 'laos-visa',
    category: 'work-visa',
    title: { en: 'Laos Urgent Recruitment — 400 USD/Month', bn: 'লাউসে জরুরী নিয়োগ বিজ্ঞপ্তি — বেতন ৪০০ USD' },
    subtitle: { en: 'Packaging Factory & Construction · 9h + OT · Company Food & Stay', bn: 'প্যাকেজিং ফ্যাক্টরি ও কনস্ট্রাকশন ওয়ার্কার · থাকা ও খাওয়া কোম্পানী' },
    src: '/assets/aistudio/592452903_122276427302194795_2506774802324798390_n_16e74ad8.jpg',
    width: 1080,
    height: 1020,
  },
  {
    id: 'vietnam-visa',
    category: 'work-visa',
    title: { en: 'Vietnam Work Permit Visa — 45,000 BDT/Month', bn: 'ভিয়েতনাম ওয়ার্ক পারমিট ভিসা — বেতন ৪৫,০০০ টাকা' },
    subtitle: { en: 'Factory & Construction Worker · 9h Duty + Overtime', bn: 'ফ্যাক্টরি ও কনস্ট্রাকশন ওয়ার্কার · ডিউটি ৯ ঘন্টা + ওটি' },
    src: '/assets/aistudio/592087080_122276427338194795_6574381689997120510_n_c5b55b67.jpg',
    width: 1080,
    height: 1080,
  },
  {
    id: 'malaysia-2026',
    category: 'malaysia-guide',
    title: { en: 'Malaysia 2026 Pre-Medical & BMET Document Guide', bn: 'মালয়েশিয়া ২০২৬ যাত্রীদের প্রয়োজনীয় কাগজপত্র গাইড' },
    subtitle: { en: '8 Mandatory Pre-Medical Steps · Bank, Nominee & BMET Rules', bn: 'মেডিকেল করার পূর্বে করণীয় ৮টি ধাপ ও BMET নির্দেশনা' },
    src: '/assets/aistudio/797974402_122321040620194795_6758937384840083982_n_e624bb89.jpg',
    width: 1024,
    height: 1536,
  },
  {
    id: 'holiday-promo',
    category: 'brand',
    title: { en: "Let's Go Travel — Holiday & Tour Commitment", bn: 'ভ্রমণ ও হলিডে প্যাকেজ — আপনার সন্তুষ্টি আমাদের অগ্রাধিকার' },
    subtitle: { en: 'Direct Booking Desk · +880 9611-081754 · +880 1789-999910', bn: 'হলিডে ট্যুর ও ভ্রমণ সহায়তা ডেস্ক' },
    src: '/assets/aistudio/488887196_2848838758609050_6337915403738185814_n_80548f00.jpg',
    width: 1280,
    height: 720,
  },
  {
    id: 'agency-emblem',
    category: 'brand',
    title: { en: "Shariatpur Tour's & Travel Official Emblem", bn: 'শরীয়তপুর ট্যুরস অ্যান্ড ট্রাভেল এজেন্সি লোগো' },
    subtitle: { en: 'Official Identity & Aviation Partner Seal', bn: 'অফিসিয়াল ব্র্যান্ড লোগো' },
    src: '/assets/aistudio/426473467_2496898777136385_2156787064428725218_n_fa45bd2a.jpg',
    width: 680,
    height: 680,
  },
];
