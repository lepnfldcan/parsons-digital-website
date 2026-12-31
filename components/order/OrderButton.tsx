import type { CSSProperties, ReactNode } from 'react';
import type { ShopItem } from '@/lib/shop';
import { askLink } from '@/components/order/AskWhatsApp';
import { payHref } from '@/lib/pay';

/** Order button: straight to Stripe checkout in the visitor's currency. Opens WhatsApp if the item has no checkout. */
export default function OrderButton({
  item, className = '', style, children,
}: { item: ShopItem; className?: string; style?: CSSProperties; children: ReactNode }) {
  if (item.pay) {
    return (
      <a href={payHref(item.pay)} rel="nofollow" aria-label={`Order ${item.name} for ${item.price}, pay securely with Stripe`} className={className} style={style}>
        {children}
      </a>
    );
  }
  return (
    <a href={askLink(item.name)} aria-label={`Ask about ${item.name} on WhatsApp`} className={className} style={style}>
      {children}
    </a>
  );
}
