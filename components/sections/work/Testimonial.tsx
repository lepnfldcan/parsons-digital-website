import { Cormorant_Garamond } from 'next/font/google';
import { TESTIMONIAL } from '@/lib/projects';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400'], style: ['italic'], preload: false });

/** Her closing line, large, across the top of the section. */
export function QuoteHeadline({ compact = false }: { compact?: boolean }) {
  return (
    <p className={`text-center italic font-light ${compact ? 'text-[24px] leading-[1.25]' : 'text-[42px] md:text-[44px] lg:text-[58px] leading-[1.1]'} text-[#7ee3f7] [text-shadow:0_0_28px_rgba(34,211,238,0.35)] [text-wrap:balance] ${serif.className}`}>
      &ldquo;{TESTIMONIAL.headline}&rdquo;
    </p>
  );
}

/** The rest of the testimonial, who said it, and what I built for her. */
export function QuoteBody() {
  return (
    <figure className="m-0">
      <blockquote className={`m-0 italic text-[20px] leading-[1.65] text-white [text-wrap:pretty] ${serif.className}`}>
        &ldquo;&hellip;{TESTIMONIAL.text}&rdquo;
      </blockquote>
      <figcaption className="mt-6 text-[13px] leading-[1.7] text-[#b4bcc8]">
        <span className="block font-bold text-white">{TESTIMONIAL.name}</span>
        {TESTIMONIAL.role}
      </figcaption>
      <p className="mt-6 text-[14.5px] font-light leading-[1.8] text-[#7ee3f7]">{TESTIMONIAL.story}</p>
    </figure>
  );
}
