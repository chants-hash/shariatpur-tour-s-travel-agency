'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import BookingDesk from '@/components/BookingDesk';
import ServicesBento from '@/components/ServicesBento';
import WorkVisaSection from '@/components/WorkVisaSection';
import PosterShowcase from '@/components/PosterShowcase';
import ContactFooter from '@/components/ContactFooter';
import { POPULAR_ROUTES, type Language } from '@/lib/agency-data';
import type { InquiryServiceType } from '@/lib/travel-logic';

export default function HomePage() {
  const [lang, setLang] = useState<Language>('en');
  const [activeService, setActiveService] = useState<InquiryServiceType>('air-ticket');
  const [prefilledDestination, setPrefilledDestination] = useState<string>(
    POPULAR_ROUTES[0].labelEn
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (service: InquiryServiceType, destination?: string) => {
    setActiveService(service);
    if (destination) {
      setPrefilledDestination(destination);
    }
    scrollToSection('booking-desk');
  };

  const handleApplyVisa = (packageLabel: string) => {
    setActiveService('work-visa');
    setPrefilledDestination(packageLabel);
    scrollToSection('booking-desk');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        lang={lang}
        onBookClick={() => handleSelectService('air-ticket', POPULAR_ROUTES[0].labelEn)}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          onLanguageChange={setLang}
          onPrimaryBook={() => handleSelectService('air-ticket', POPULAR_ROUTES[0].labelEn)}
          onExploreVisas={() => scrollToSection('work-visas')}
        />

        <BookingDesk
          lang={lang}
          activeService={activeService}
          prefilledDestination={prefilledDestination}
          onServiceChange={setActiveService}
          onDestinationChange={setPrefilledDestination}
        />

        <ServicesBento lang={lang} onSelectService={handleSelectService} />

        <WorkVisaSection lang={lang} onApplyVisa={handleApplyVisa} />

        <PosterShowcase lang={lang} />
      </main>

      <ContactFooter
        lang={lang}
        onBookTicket={() => handleSelectService('air-ticket', POPULAR_ROUTES[0].labelEn)}
      />
    </div>
  );
}
