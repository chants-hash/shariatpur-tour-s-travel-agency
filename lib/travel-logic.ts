import type { AgencyPoster, MalaysiaChecklistItem, VisaPackage } from './agency-data';

export type InquiryServiceType = 'air-ticket' | 'date-change' | 'work-visa' | 'holiday-package';

export interface BookingInquiryInput {
  serviceType: InquiryServiceType;
  fullName: string;
  phone: string;
  routeOrCountry: string;
  preferredDate: string;
  passengers: number;
  notes?: string;
}

export interface ValidationErrors {
  fullName?: string;
  phone?: string;
  routeOrCountry?: string;
  preferredDate?: string;
  passengers?: string;
}

export interface SubmittedInquiry extends BookingInquiryInput {
  referenceId: string;
  submittedAt: string;
  whatsappUrl: string;
}

const PHONE_REGEX = /^(?:\+?8801[3-9]\d{8}|01[3-9]\d{8}|\+?[1-9]\d{7,14})$/;

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s()-]/g, '').replace(/-/g, '');
}

export function validateInquiryInput(input: BookingInquiryInput): {
  valid: boolean;
  errors: ValidationErrors;
} {
  const errors: ValidationErrors = {};

  const trimmedName = input.fullName.trim();
  if (!trimmedName || trimmedName.length < 2) {
    errors.fullName = 'Please enter passenger full name (at least 2 characters).';
  }

  const cleanedPhone = normalizePhone(input.phone.trim());
  if (!cleanedPhone) {
    errors.phone = 'Mobile or WhatsApp number is required.';
  } else if (!PHONE_REGEX.test(cleanedPhone)) {
    errors.phone = 'Enter a valid Bangladesh (01XXXXXXXXX) or international phone number.';
  }

  if (!input.routeOrCountry.trim()) {
    errors.routeOrCountry = 'Please select or enter a destination route or country.';
  }

  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please choose your target travel or appointment date.';
  }

  if (!Number.isInteger(input.passengers) || input.passengers < 1 || input.passengers > 25) {
    errors.passengers = 'Passenger count must be between 1 and 25.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateBookingReference(
  serviceType: InquiryServiceType,
  sequenceNumber: number
): string {
  const prefixMap: Record<InquiryServiceType, string> = {
    'air-ticket': 'TKT',
    'date-change': 'CHG',
    'work-visa': 'VSA',
    'holiday-package': 'PKG',
  };
  const padded = String(Math.max(1, sequenceNumber)).padStart(4, '0');
  return `STA-${prefixMap[serviceType]}-${padded}`;
}

export function buildWhatsAppUrl(
  agencyWhatsappRaw: string,
  inquiry: BookingInquiryInput,
  referenceId: string
): string {
  const serviceLabels: Record<InquiryServiceType, string> = {
    'air-ticket': 'New Air Ticket Booking',
    'date-change': 'Ticket Date Change / Validity Extension',
    'work-visa': 'Overseas Work Permit Visa Inquiry',
    'holiday-package': 'Holiday / Hotel Tour Package',
  };

  const lines = [
    `Hello Shariatpur Tours & Travel Agency,`,
    `Reference: ${referenceId}`,
    `Service: ${serviceLabels[inquiry.serviceType]}`,
    `Name: ${inquiry.fullName.trim()}`,
    `Phone: ${inquiry.phone.trim()}`,
    `Route / Destination: ${inquiry.routeOrCountry.trim()}`,
    `Preferred Date: ${inquiry.preferredDate.trim()}`,
    `Travelers: ${inquiry.passengers}`,
  ];

  if (inquiry.notes && inquiry.notes.trim()) {
    lines.push(`Details: ${inquiry.notes.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  const cleanNumber = agencyWhatsappRaw.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

export interface ChecklistProgress {
  completedCount: number;
  totalCount: number;
  percentage: number;
  readyForMedical: boolean;
  missingCriticalIds: string[];
}

export function calculateChecklistProgress(
  items: MalaysiaChecklistItem[],
  checkedIds: ReadonlySet<string> | string[]
): ChecklistProgress {
  const checkedSet = checkedIds instanceof Set ? checkedIds : new Set(checkedIds);
  const totalCount = items.length;
  if (totalCount === 0) {
    return {
      completedCount: 0,
      totalCount: 0,
      percentage: 0,
      readyForMedical: false,
      missingCriticalIds: [],
    };
  }

  let completedCount = 0;
  const missingCriticalIds: string[] = [];

  for (const item of items) {
    if (checkedSet.has(item.id)) {
      completedCount += 1;
    } else if (item.criticalPreBmet) {
      missingCriticalIds.push(item.id);
    }
  }

  const percentage = Math.round((completedCount / totalCount) * 100);
  return {
    completedCount,
    totalCount,
    percentage,
    readyForMedical: completedCount === totalCount && missingCriticalIds.length === 0,
    missingCriticalIds,
  };
}

export interface EarningsEstimate {
  baseBDT: number;
  overtimeBDT: number;
  totalMonthlyBDT: number;
  usdEquivalent: number;
}

export function estimateMonthlyEarnings(
  pkg: Pick<VisaPackage, 'baseSalaryAmount' | 'baseSalaryCurrency' | 'overtimeHourlyRateBDT'>,
  dailyOvertimeHours: number,
  workingDaysPerMonth = 26,
  usdToBdtRate = 120
): EarningsEstimate {
  const clampedOt = Math.max(0, Math.min(5, dailyOvertimeHours));
  const baseBDT =
    pkg.baseSalaryCurrency === 'USD'
      ? Math.round(pkg.baseSalaryAmount * usdToBdtRate)
      : pkg.baseSalaryAmount;
  const overtimeBDT = Math.round(clampedOt * workingDaysPerMonth * pkg.overtimeHourlyRateBDT);
  const totalMonthlyBDT = baseBDT + overtimeBDT;
  const usdEquivalent = Math.round(totalMonthlyBDT / usdToBdtRate);

  return {
    baseBDT,
    overtimeBDT,
    totalMonthlyBDT,
    usdEquivalent,
  };
}

export function filterGalleryPosters(
  posters: AgencyPoster[],
  category: 'all' | AgencyPoster['category']
): AgencyPoster[] {
  if (category === 'all') return posters;
  return posters.filter((poster) => poster.category === category);
}
