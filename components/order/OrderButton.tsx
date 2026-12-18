import type { CSSProperties, ReactNode } from 'react';
import type { ShopItem } from '@/lib/shop';

/** Order link: goes straight to the item's Stripe checkout. */
export default function OrderButton({
  item, className = '', style, children,
}: { item: ShopItem; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <a
      href={item.stripeUrl}
      aria-label={`Order ${item.name} for ${item.price}, pay securely with Stripe`}
      className={className}
      style={style}
    >
      {children}
    </a>
  );
}
