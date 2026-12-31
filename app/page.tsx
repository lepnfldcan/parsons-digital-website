import { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import PathsIntro from '@/components/sections/PathsIntro';
import Services from '@/components/sections/Services';
import CarePlanBlock from '@/components/sections/CarePlanBlock';
import WhyMe from '@/components/sections/WhyMe';
import HowItWorks from '@/components/sections/HowItWorks';
import CaseStudy from '@/components/sections/CaseStudy';
import Contact from '@/components/sections/Contact';
import Faq from '@/components/sections/Faq';
import Shop from '@/components/sections/shop/Shop';
import Genie from '@/components/genie/Genie';
import { homeJsonLd } from '@/lib/structured-data';
import { pageUrls } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Parsons Digital — Web Design for Service Businesses',
  description:
    'I build websites for service businesses — clear prices, you own everything, and you work directly with me.',
  ...pageUrls('/'),
};

function Divider() {
  return <div className="w-full max-w-[1200px] mx-auto h-px bg-[rgba(244,243,240,0.08)]" />;
}

export default function Home() {
  return (
    <main className="bg-[#1e2530] flex flex-col md:block">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, '\\u003c') }}
      />
      {/* Phones reorder these groups with CSS `order`: work moves down, just above contact.
          From md up, main is a normal block and everything shows in the order written here. */}
      <div className="order-1">
        <Hero />
      </div>
      <div className="order-2 md:hidden">
        <PathsIntro />
      </div>
      <div className="order-4 max-md:border-t max-md:border-[rgba(244,243,240,0.08)]">
        <CaseStudy />
      </div>
      <div className="max-md:hidden">
        <Divider />
      </div>
      <div className="order-3">
        <Services />
        <CarePlanBlock />
        <Shop />
        <Divider />
        <WhyMe />
        <Divider />
        <HowItWorks />
        <Divider />
        <Faq />
      </div>
      <div className="order-5">
        <Divider />
        <Contact />
      </div>
      <Genie />
    </main>
  );
}
