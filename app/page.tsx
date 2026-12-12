import { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import MobileHero from '@/components/sections/MobileHero';
import Services from '@/components/sections/Services';
import WhyMe from '@/components/sections/WhyMe';
import HowItWorks from '@/components/sections/HowItWorks';
import CaseStudy from '@/components/sections/CaseStudy';
import Contact from '@/components/sections/Contact';
import Faq from '@/components/sections/Faq';
import Shop from '@/components/sections/shop/Shop';
import Genie from '@/components/genie/Genie';
import OrderSheet from '@/components/order/OrderSheet';
import { homeJsonLd } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Parsons Digital — Web Design for Service Businesses',
  description:
    'I build clean, fast websites for local businesses — from a single landing page to a fully custom build with booking, payments, or a chatbot.',
  alternates: { canonical: '/' },
};

function Divider() {
  return <div className="w-full max-w-[1200px] mx-auto h-px bg-[rgba(244,243,240,0.08)]" />;
}

export default function Home() {
  return (
    <main className="bg-[#1e2530]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="md:hidden">
        <MobileHero />
      </div>
      <Hero />
      <CaseStudy />
      <Divider />
      <Services />
      <Shop />
      <Divider />
      <WhyMe />
      <Divider />
      <HowItWorks />
      <Divider />
      <Faq />
      <Divider />
      <Contact />
      <Genie />
      <OrderSheet />
    </main>
  );
}
