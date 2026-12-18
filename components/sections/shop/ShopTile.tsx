import ShopIcon from '@/components/sections/shop/ShopIcons';
import type { ShopItem } from '@/lib/shop';
import OrderLink from '@/components/order/OrderButton';
import AskWhatsApp from '@/components/order/AskWhatsApp';

/**
 * hero: the big bestseller tile.
 * tile: compact 2-up tile on phones, full bento tile from md.
 * wide: full-width row (Quick Fix) with the founding price next to the struck-through regular price.
 */
export type ShopTileVariant = 'hero' | 'tile' | 'wide';

const toNumber = (price: string) => Number(price.replace(/[^0-9.]/g, ''));

const cardStyle = {
  background: 'linear-gradient(165deg, rgba(244,243,240,0.06) 0%, rgba(244,243,240,0.02) 100%)',
  border: '1px solid rgba(244,243,240,0.09)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const;

const glass = {
  background: 'rgba(244,243,240,0.08)',
  border: '1px solid rgba(244,243,240,0.14)',
  backdropFilter: 'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
} as const;

function PriceTag({ price, hero }: { price: string; hero: boolean }) {
  return (
    <span
      className={`absolute z-10 inline-flex items-center rounded-full text-[#f4f3f0] font-bold tracking-[-0.01em] ${
        hero
          ? 'top-6 right-6 px-3.5 py-[7px] text-[18px]'
          : 'top-4 right-4 px-[9px] py-[3px] text-[12.5px] md:px-[11px] md:py-[5px] md:text-[14px]'
      }`}
      style={glass}
    >
      {price}
    </span>
  );
}

function OrderButton({ item, variant }: { item: ShopItem; variant: ShopTileVariant }) {
  const size =
    variant === 'hero'
      ? 'px-5 py-[11px] text-[13px]'
      : variant === 'wide'
      ? 'px-[15px] py-2 text-[13px]'
      : 'px-3 py-[7px] text-[12px] md:px-[15px] md:py-2 md:text-[13px]';
  return (
    <OrderLink
      item={item}
      className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-lg font-semibold text-white no-underline bg-[#0891b2] hover:bg-[#0779a0] transition-colors duration-200 ${size}`}
    >
      Order
      <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </OrderLink>
  );
}

/** Coloured stage glow behind the icon + hover ring in the item colour. */
function Decor({ item, hero }: { item: ShopItem; hero: boolean }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute pointer-events-none transition-opacity duration-500 opacity-70 group-hover:opacity-100"
        style={{
          top: hero ? '-10%' : '-25%', left: hero ? '-5%' : '-20%', width: hero ? '90%' : '110%', height: hero ? '75%' : '85%',
          background: `radial-gradient(circle at 40% 45%, ${item.accent}30 0%, ${item.accent}0d 40%, transparent 70%)`,
          filter: 'blur(10px)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ borderRadius: 'inherit', boxShadow: `inset 0 0 0 1px ${item.accent}40` }}
      />
    </>
  );
}

function Icon({ item, className }: { item: ShopItem; className: string }) {
  return (
    <div className={`relative z-[5] ${className}`}>
      <div className="shop-icon w-full h-full">
        <ShopIcon icon={item.icon} scope="shop" />
      </div>
    </div>
  );
}

/** Wide row: icon, then name + what's included, then founding price (regular price struck through) + Order. */
function WideTile({ item }: { item: ShopItem }) {
  return (
    <article
      className="shop-card group relative overflow-hidden flex flex-col gap-3 md:flex-row md:items-center md:gap-6 rounded-2xl md:rounded-[20px] p-4 md:py-5 md:px-[22px] transition-[transform,border-color] duration-500 hover:-translate-y-1"
      style={cardStyle}
    >
      <Decor item={item} hero={false} />
      <Icon item={item} className="shrink-0 w-[62px] h-[62px] md:w-20 md:h-20" />

      <div className="relative z-10 flex-1 min-w-0">
        <h3 className="text-[15px] md:text-[18px] font-extrabold text-[#f4f3f0] tracking-[-0.02em] leading-[1.15] mb-1 md:mb-1.5">
          {item.name}
        </h3>
        <p className="text-[11.5px] md:text-[13px] font-light leading-[1.55] text-[rgba(244,243,240,0.6)] md:max-w-[560px]">
          {item.tagline}
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 md:flex-col md:items-end md:justify-center md:gap-2 md:shrink-0 md:text-right">
        <div>
          <div className="flex items-baseline gap-2 md:justify-end">
            <span className="text-[22px] md:text-[26px] font-extrabold text-[#f4f3f0] tracking-[-0.02em] leading-none">{item.price}</span>
            {item.regularPrice && (
              <span className="text-[13px] md:text-[14px] font-medium text-[#7a8494] line-through">
                <span className="sr-only">Regular price </span>{item.regularPrice}
              </span>
            )}
            <span className="text-[10.5px] font-semibold tracking-[0.08em] text-[#7a8494]">USD</span>
          </div>
          {item.foundingNote && (
            <div className="mt-1 text-[11px] font-medium text-[#ffb37a]">{item.foundingNote}</div>
          )}
        </div>
        <span className="inline-flex items-center gap-2">
          <OrderButton item={item} variant="wide" />
          <AskWhatsApp product={item.name} size={34} />
        </span>
      </div>
    </article>
  );
}

export default function ShopTile({ item, variant }: { item: ShopItem; variant: ShopTileVariant }) {
  if (variant === 'wide') return <WideTile item={item} />;
  const hero = variant === 'hero';

  return (
    <article
      className={`shop-card group relative h-full overflow-hidden flex flex-col transition-[transform,border-color] duration-500 hover:-translate-y-1 ${
        hero ? 'rounded-[20px] p-7' : 'rounded-2xl p-4 md:rounded-[20px] md:p-[22px]'
      }`}
      style={cardStyle}
    >
      <Decor item={item} hero={hero} />
      <PriceTag price={item.price} hero={hero} />

      {item.badge && (
        <span
          className="relative z-10 self-start inline-flex items-center gap-1.5 mb-3"
          style={{
            padding: '4px 10px', borderRadius: '9999px', fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
            color: '#f5c46b', background: 'rgba(245,181,68,0.1)', border: '1px solid rgba(245,181,68,0.3)',
          }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z" />
          </svg>
          {item.badge}
        </span>
      )}

      {/* Icon */}
      {hero ? (
        <div className="relative z-[5] my-auto self-center w-[clamp(160px,14vw,200px)] h-[clamp(160px,14vw,200px)]">
          <div className="w-full h-full shop-idle">
            <div className="shop-icon w-full h-full">
              <ShopIcon icon={item.icon} scope="shop-hero" />
            </div>
          </div>
        </div>
      ) : (
        <Icon item={item} className="mb-3 w-[62px] h-[62px] md:w-20 md:h-20" />
      )}

      {/* Content */}
      <div className={`relative z-10 ${hero ? 'mt-4' : 'mt-auto'}`}>
        <h3
          className={`font-extrabold text-[#f4f3f0] tracking-[-0.02em] leading-[1.15] ${
            hero ? 'text-[28px] mb-1.5' : 'text-[15px] mb-1 md:text-[18px] md:mb-1.5'
          }`}
        >
          {item.name}
        </h3>
        {hero && item.includes && (
          <ul className="flex flex-wrap gap-2 mb-4" aria-label="What's included">
            {item.includes.map((inc) => (
              <li
                key={inc}
                className="inline-flex items-center gap-1.5"
                style={{
                  padding: '6px 11px 6px 8px', borderRadius: '10px', fontSize: '12px', fontWeight: 500, color: 'rgba(244,243,240,0.85)',
                  background: 'rgba(244,243,240,0.05)', border: '1px solid rgba(244,243,240,0.09)',
                }}
              >
                <span aria-hidden="true" style={{ width: '14px', height: '14px', borderRadius: '5px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: item.accent }}>
                  <svg width="8" height="8" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.2l2.3 2.3 4.7-5" stroke="#06303b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                {inc}
              </li>
            ))}
          </ul>
        )}
        {!(hero && item.includes) && (
          <p
            className={`font-light leading-[1.55] text-[rgba(244,243,240,0.6)] ${
              hero ? 'text-[15px] mb-3.5 max-w-[400px]' : 'text-[11.5px] mb-3 md:text-[13px] md:mb-3.5'
            }`}
          >
            {item.tagline}
          </p>
        )}
        {/* Hero: keep clear of the "How it works" button that sits at the right of this row */}
        <div className={`flex items-center gap-3 flex-wrap ${hero ? 'pr-[124px]' : ''}`}>
          <span className="inline-flex items-center gap-1.5 md:gap-2">
            <OrderButton item={item} variant={variant} />
            {/* Small tiles on phones: no room beside the flip button, so WhatsApp lives on the tile's back there. */}
            <AskWhatsApp product={item.name} size={hero ? 40 : 32} className={hero ? '' : 'max-md:hidden!'} />
          </span>
          {item.separately && hero && (
            <span className="text-[12px] text-[#7a8494]">
              Bundle · <span className="line-through">{item.separately}</span> separately
            </span>
          )}
          {item.separately && !hero && (
            <span
              className="font-bold text-[10.5px] md:text-[11.5px]"
              style={{ padding: '3px 8px', borderRadius: '8px', color: '#ffe2a3', background: 'rgba(245,181,68,0.14)', border: '1px solid rgba(245,181,68,0.3)' }}
            >
              Save ${toNumber(item.separately) - toNumber(item.price)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
