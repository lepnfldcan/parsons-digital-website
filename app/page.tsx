import { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import MobilePaths from '@/components/sections/MobilePaths';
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

// Phones reorder with max-md:order-*: work moves to the end, just above contact.
function Divider() {
  return <div className="w-full max-w-[1200px] mx-auto h-px bg-[rgba(244,243,240,0.08)]" />;
}

export default function Home() {
  return (
    <main className="bg-[#1e2530] max-md:flex max-md:flex-col max-md:[&>*]:w-full max-md:[&>*]:min-w-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <MobilePaths />
      <div className="max-md:order-1">
        <div className="md:hidden">
          <Divider />
        </div>
        <CaseStudy />
      </div>
      <Divider />
      <Services />
      <CarePlanBlock />
      <Shop />
      <Divider />
      <WhyMe />
      <Divider />
      <HowItWorks />
      <Divider />
      <Faq />
      <div className="max-md:order-2">
        <Divider />
        <Contact />
      </div>
      <Genie />
    </main>
  );
}
