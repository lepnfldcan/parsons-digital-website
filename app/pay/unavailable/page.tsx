import type { Metadata } from 'next';
import ButtonPrimary from '@/components/ui/ButtonPrimary';
import NoticePage from '@/components/ui/NoticePage';
import { CONTACT } from '@/lib/contact';

export const metadata: Metadata = {
  title: 'Checkout Not Available | Parsons Digital',
  description: "The checkout didn't open. Message me on WhatsApp and I'll sort it out.",
  robots: { index: false, follow: true },
};

export default function Unavailable() {
  const message = encodeURIComponent("Hi Liam! The checkout on your site didn't open for me.");
  return (
    <NoticePage
      title="The checkout didn't open."
      action={<ButtonPrimary href={`${CONTACT.whatsapp}?text=${message}`}>Message me on WhatsApp</ButtonPrimary>}
    >
      <p>
        You haven&apos;t been charged. Message me and I&apos;ll sort it out, or email{' '}
        <a href={`mailto:${CONTACT.email}`} className="text-[#7ee3f7] underline underline-offset-2">{CONTACT.email}</a>.
      </p>
    </NoticePage>
  );
}
