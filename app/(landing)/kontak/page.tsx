"use client";

import ContactHero from "@/components/contact/ContactHero";
import ContactInfoCards from "@/components/contact/ContactInfoCards";
import ContactFormSection from "@/components/contact/ContactFormSection";
import ContactFAQ from "@/components/contact/ContactFAQ";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background font-body-md">
      <ContactHero />
      <ContactInfoCards />
      <ContactFormSection />
      <ContactFAQ />
    </main>
  );
}
