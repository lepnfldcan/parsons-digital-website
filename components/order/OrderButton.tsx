'use client';

import type { CSSProperties, ReactNode } from 'react';
import { orderLink, type ShopItem } from '@/lib/shop';

export const ORDER_EVENT = 'order:open';

/**
 * Opens the order sheet for an item. The href is a WhatsApp fallback,
 * used only if JavaScript hasn't loaded yet.
 */
export default function OrderButton({
  item, className = '', style, children,
}: { item: ShopItem; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <a
      href={orderLink(item)}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        window.dispatchEvent(new CustomEvent(ORDER_EVENT, { detail: { id: item.id } }));
      }}
      aria-haspopup="dialog"
      aria-label={`Order ${item.name} for ${item.price}`}
      className={className}
      style={style}
    >
      {children}
    </a>
  );
}
