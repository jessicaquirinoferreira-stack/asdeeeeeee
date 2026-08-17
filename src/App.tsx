import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SolutionsShowcase } from './components/SolutionsShowcase';
import { SavingsSimulator } from './components/SavingsSimulator';
import { NationalCoverageMap } from './components/NationalCoverageMap';
import { VideoTestimonials } from './components/VideoTestimonials';
import { GoogleReviewsAndWhatsAppProof } from './components/GoogleReviewsAndWhatsAppProof';
import { Benefits } from './components/Benefits';
import { HowItWorks } from './components/HowItWorks';
import { QuickBillForm } from './components/QuickBillForm';
import { AboutCarlos } from './components/AboutCarlos';
import { PartnershipCredibility } from './components/PartnershipCredibility';
import { InstagramGallery } from './components/InstagramGallery';
import { UrgencyCta } from './components/UrgencyCta';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SalesStickyBar } from './components/SalesStickyBar';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A3D2A] text-white flex flex-col font-sans selection:bg-[#C9A227] selection:text-black pb-16 sm:pb-0">
      {/* Fixed Luxury Header */}
      <Header />

      {/* Main Landing Page Content */}
      <main className="flex-1">
        {/* 1. Hero Section with Carlos Lenz */}
        <Hero />

        {/* 2. All-in-One Multi-Product Solutions Showcase (Energia, Telecom, Seguros BP, Mercado Livre, Licenciados) */}
        <SolutionsShowcase />

        {/* 3. Interactive Energy Savings Simulator */}
        <SavingsSimulator />

        {/* 4. National Coverage Map (Concessionárias Atendidas) */}
        <NationalCoverageMap />

        {/* 5. Streamable Video Testimonial Player & Social Proof */}
        <VideoTestimonials />

        {/* 6. Official Google Certified 4.9 Stars & WhatsApp Real Chat Reviews */}
        <GoogleReviewsAndWhatsAppProof />

        {/* 7. Core Benefits & Regulatory Highlights (Lei 14.300) */}
        <Benefits />

        {/* 7. How It Works (Step-by-Step) */}
        <HowItWorks />

        {/* 8. Quick Bill Assessment Form */}
        <QuickBillForm />

        {/* 9. About Carlos Lenz (Human & Direct) */}
        <AboutCarlos />

        {/* 10. Credibility & Partnership (iGreen + Vibra) */}
        <PartnershipCredibility />

        {/* 11. Instagram Social Proof Gallery */}
        <InstagramGallery />

        {/* 12. Attention & Final Urgency CTA */}
        <UrgencyCta />

        {/* 13. FAQ Accordion */}
        <Faq />
      </main>

      {/* Footer */}
      <Footer />

      {/* Fixed WhatsApp CTA Button (Bottom Right) */}
      <FloatingWhatsApp />

      {/* Extreme Sales Notification Toasts & Mobile Sticky Bar */}
      <SalesStickyBar />
    </div>
  );
}

