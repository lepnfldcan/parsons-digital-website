import ShopIcon from '@/components/sections/shop/ShopIcons';
import type { ShopItem } from '@/lib/shop';
import OrderLink from '@/components/order/OrderButton';

type Variant = 'hero' | 'tile' | 'compact';

const toNumber = (price: string) => Number(price.replace(/[^0-9.]/g, ''));

function PriceTag({ price, size }: { price: string; size: Variant }) {
  const big = size === 'hero';
  return (
    <span
      className="absolute z-10 inline-flex items-center"
      style={{
        top: big ? '24px' : '16px', right: big ? '24px' : '16px',
        padding: big ? '7px 14px' : size === 'compact' ? '3px 9px' : '5px 11px',
        borderRadius: '9999px',
        background: 'rgba(244,243,240,0.08)', color: '#f4f3f0',
        border: '1px solid rgba(244,243,240,0.14)',
        backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
        fontWeight: 700, fontSize: big ? '18px' : size === 'compact' ? '12.5px' : '14px', letterSpacing: '-0.01em',
      }}
    >
      {price}
    </span>
  );
}

function OrderButton({ item, size }: { item: ShopItem; size: Variant }) {
  return (
    <OrderLink
      item={item}
      className="relative z-10 inline-flex items-center justify-center gap-2 font-semibold text-white no-underline bg-[#0891b2] hover:bg-[#0779a0] transition-colors duration-200"
      style={{
        padding: size === 'hero' ? '11px 20px' : size === 'compact' ? '7px 12px' : '8px 15px',
        fontSize: size === 'compact' ? '12px' : '13px',
        borderRadius: '8px',
      }}
    >
      Order
      <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </OrderLink>
  );
}

export default function ShopTile({ item, variant, scope }: { item: ShopItem; variant: Variant; scope: 'm' | 'd' }) {
  const hero = variant === 'hero';
  const compact = variant === 'compact';
  const iconSize = hero ? 'clamp(160px, 14vw, 200px)' : compact ? '62px' : '80px';

  return (
    <article
      className="shop-card group relative h-full overflow-hidden flex flex-col transition-[transform,border-color] duration-500 hover:-translate-y-1"
      style={{
        borderRadius: compact ? '16px' : '20px',
        padding: hero ? '28px' : compact ? '16px' : '22px',
        background: 'linear-gradient(165deg, rgba(244,243,240,0.06) 0%, rgba(244,243,240,0.02) 100%)',
        border: '1px solid rgba(244,243,240,0.09)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Coloured stage glow behind the icon */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none transition-opacity duration-500 opacity-70 group-hover:opacity-100"
        style={{
          top: hero ? '-10%' : '-25%', left: hero ? '-5%' : '-20%', width: hero ? '90%' : '110%', height: hero ? '75%' : '85%',
          background: `radial-gradient(circle at 40% 45%, ${item.accent}30 0%, ${item.accent}0d 40%, transparent 70%)`,
          filter: 'blur(10px)',
        }}
      />
      {/* Hover ring in the item colour */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ borderRadius: 'inherit', boxShadow: `inset 0 0 0 1px ${item.accent}40` }}
      />

      <PriceTag price={item.price} size={variant} />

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
      <div className={`relative z-[5] ${hero ? 'my-auto self-center' : 'mb-3'}`} style={{ width: iconSize, height: iconSize }}>
        <div className={`w-full h-full ${hero ? 'shop-idle' : ''}`}>
          <div className="shop-icon w-full h-full">
            <ShopIcon icon={item.icon} scope={`${scope}-${variant}`} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={`relative z-10 ${hero ? 'mt-4' : 'mt-auto'}`}>
        <h3
          className="font-extrabold text-[#f4f3f0] tracking-[-0.02em] leading-[1.15]"
          style={{ fontSize: hero ? '28px' : compact ? '15px' : '18px', marginBottom: compact ? '4px' : '6px' }}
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
        {!compact && !(hero && item.includes) && (
          <p className="font-light leading-[1.55]" style={{ fontSize: hero ? '15px' : '13px', color: 'rgba(244,243,240,0.6)', marginBottom: '14px', maxWidth: hero ? '400px' : undefined }}>
            {item.tagline}
          </p>
        )}
        {/* Hero: keep clear of the "How it works" button that sits at the right of this row */}
        <div className="flex items-center gap-3 flex-wrap" style={hero ? { paddingRight: '124px' } : undefined}>
          <OrderButton item={item} size={variant} />
          {item.separately && hero && (
            <span className="text-[12px] text-[#7a8494]">
              Bundle · <span className="line-through">{item.separately}</span> separately
            </span>
          )}
          {item.separately && variant === 'tile' && (
            <span
              className="font-bold"
              style={{ fontSize: compact ? '10.5px' : '11.5px', padding: '3px 8px', borderRadius: '8px', color: '#ffe2a3', background: 'rgba(245,181,68,0.14)', border: '1px solid rgba(245,181,68,0.3)' }}
            >
              Save ${toNumber(item.separately) - toNumber(item.price)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
