import type { CSSProperties, ReactNode } from 'react';
import type { ShopItem } from '@/lib/shop';
import { askLink } from '@/components/order/AskWhatsApp';

/** Order link: goes straight to the item's Stripe checkout, or to WhatsApp until that checkout exists. */
export default function OrderButton({
  item, className = '', style, children,
}: { item: ShopItem; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <a
      href={item.stripeUrl || askLink(item.name)}
      aria-label={item.stripeUrl ? `Order ${item.name} for ${item.price}, pay securely with Stripe` : `Ask about ${item.name} on WhatsApp`}
      className={className}
      style={style}
    >
      {children}
    </a>
  );
}
