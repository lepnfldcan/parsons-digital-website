import { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import WhyMe from '@/components/sections/WhyMe';
import HowItWorks from '@/components/sections/HowItWorks';
import CaseStudy from '@/components/sections/CaseStudy';
import Contact from '@/components/sections/Contact';
import Faq from '@/components/sections/Faq';
import Shop from '@/components/sections/shop/Shop';
import LaunchMenu from '@/components/sections/LaunchMenu';
import { SHOW_LEGACY_OFFERS } from '@/lib/offers';
import Genie from '@/components/genie/Genie';
import { homeJsonLd } from '@/lib/structured-data';
import { pageUrls } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Parsons Digital — Web Design for Service Businesses',
  description:
    'Websites from $199, $27 quick fixes and monthly website and Google care for small businesses in Canada, the US and Mexico. 2027 launch prices.',
  ...pageUrls('/'),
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
      <Hero />
      <CaseStudy />
      <Divider />
      {SHOW_LEGACY_OFFERS ? (
        <>
          <Services />
          <Shop />
        </>
      ) : (
        <LaunchMenu />
      )}
      <Divider />
      <WhyMe />
      <Divider />
      <HowItWorks />
      <Divider />
      <Faq />
      <Divider />
      <Contact />
      <Genie />
    </main>
  );
}
