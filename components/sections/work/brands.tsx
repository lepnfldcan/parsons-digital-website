import { Cormorant_Garamond, Fraunces } from 'next/font/google';

/* Each client's own wordmark, in its light-on-dark colours. */
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], preload: false });
const fraunces = Fraunces({ subsets: ['latin'], weight: ['500'], preload: false });

function LuminaryLockup() {
  return (
    <span className="flex items-center gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/work-luminary-mark.svg" alt="" width={30} height={30} className="shrink-0" />
      <span className={`flex flex-col ${cormorant.className}`}>
        <span className="text-[18px] font-medium uppercase leading-none tracking-[0.26em] text-[#e2c678]">Luminary</span>
        <span className="mt-1 text-[8px] font-semibold uppercase leading-none tracking-[0.3em] text-[#c8a96e]">Integrative Health</span>
      </span>
    </span>
  );
}

/** Name only, in the clinic's own typeface and a lighter version of its coral. */
function NorthwestLockup() {
  return <span className={`text-[23px] font-medium leading-[1.3] text-[#f58369] ${fraunces.className}`}>Northwest Veterinary</span>;
}

export const LOCKUPS: Record<string, () => React.JSX.Element> = {
  luminary: LuminaryLockup,
  'northwest-vet': NorthwestLockup,
};
