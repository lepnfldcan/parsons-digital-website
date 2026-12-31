import SectionEyebrow from '@/components/ui/SectionEyebrow';
import RevealWrapper from '@/components/ui/RevealWrapper';
import ContactForm from '@/components/ui/ContactForm';
import ContactOptions from '@/components/ui/ContactOptions';

export default function Contact() {
  return (
    <section id="contact" className="max-w-[1200px] mx-auto relative overflow-hidden md:overflow-visible py-20 px-6 md:py-[120px] md:px-[60px]">
      {/* Radial glow (phones) */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 90% 60% at 50% 50%, rgba(8,145,178,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative z-10">
        <SectionEyebrow num="07" center desktopMb="md:mb-12">Get in touch</SectionEyebrow>

        <RevealWrapper>
          <h2 className="text-[32px] md:text-[clamp(36px,5vw,64px)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#f4f3f0] mb-3 md:mb-4 max-w-[700px] mx-auto text-center">
            Ready to get started?
          </h2>
        </RevealWrapper>

        <RevealWrapper delay={100}>
          <p className="text-[15px] md:text-[16px] font-light text-[rgba(244,243,240,0.45)] max-w-[320px] md:max-w-[420px] mx-auto mb-8 md:mb-12 leading-[1.7] text-center">
            Send me a message and tell me what you&apos;re working with. I&apos;ll get back to you the same business day.
          </p>
        </RevealWrapper>

        <RevealWrapper delay={200}>
          <ContactOptions />
        </RevealWrapper>

        <RevealWrapper delay={200}>
          <ContactForm />
        </RevealWrapper>
      </div>
    </section>
  );
}
