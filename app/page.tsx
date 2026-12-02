import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { HomeServiceLeakguardTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as HomeServiceLeakguardTemplateData;
  const sections = data.categories.HomeServiceLeakguard.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.HomeServiceLeakguardHero2} />,
    AboutUs: (
      <AboutUs data={sections.AboutUs.variants.HomeServiceLeakguardAboutUs2} />
    ),
    Services: (
      <Services data={sections.Services.variants.HomeServiceLeakguardServices2} />
    ),
    WhyChooseUs: (
      <WhyChooseUs
        data={sections.WhyChooseUs.variants.HomeServiceLeakguardWhyChooseUs2}
      />
    ),
    Testimonials: (
      <Testimonials
        data={sections.Testimonials.variants.HomeServiceLeakguardTestimonials2}
      />
    ),
    Faq: <Faq data={sections.Faq.variants.HomeServiceLeakguardFaq2} />,
    Contact: (
      <Contact data={sections.Contact.variants.HomeServiceLeakguardContact2} />
    ),
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
