'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import ShopIcon from '@/components/sections/shop/ShopIcons';
import { ORDER_EVENT } from '@/components/order/OrderButton';
import { SHOP_ITEMS, type ShopItem } from '@/lib/shop';
import { CONTACT } from '@/lib/contact';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field = 'w-full bg-[rgba(244,243,240,0.06)] text-[14px] text-[#f4f3f0] placeholder:text-[#7a8494] rounded-xl px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-[#0891b2]';
const fieldBorder = { border: '1px solid rgba(244,243,240,0.1)' };

function points(item: ShopItem) {
  return item.backPoints ?? item.includes ?? item.tagline.replace(/\.$/, '').split(/\s\+\s|,\s/);
}

function orderText(item: ShopItem, name: string, business: string, details: string) {
  const lines = [`• ${item.name} (${item.price})`, `• Name: ${name}`];
  if (business) lines.push(`• Business: ${business}`);
  if (details) lines.push(`• Details: ${details}`);
  return `Hi Liam! New order from the website:\n\n${lines.join('\n')}`;
}

/** Quick order sheet: product summary + short form → WhatsApp (or email via /api/contact). */
export default function OrderSheet() {
  const [item, setItem] = useState<ShopItem | null>(null);
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [details, setDetails] = useState('');
  const [emailMode, setEmailMode] = useState(false);
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const found = SHOP_ITEMS.find((i) => i.id === (e as CustomEvent<{ id: string }>).detail.id);
      if (!found) return;
      setItem(found);
      setStatus('idle');
      setEmailMode(false);
      setDetails(''); // notes are per order; name + business stay filled for convenience
    };
    window.addEventListener(ORDER_EVENT, onOpen);
    return () => window.removeEventListener(ORDER_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!item) return;
    if (window.matchMedia('(min-width: 768px)').matches) nameRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setItem(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item]);

  if (!item) return null;

  const sendWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return nameRef.current?.focus();
    const url = `${CONTACT.whatsapp}?text=${encodeURIComponent(orderText(item, name.trim(), business.trim(), details.trim()))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus('sent');
  };

  const sendEmail = async () => {
    if (!name.trim()) return nameRef.current?.focus();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service: `Order: ${item.name} (${item.price})`,
          message: [business && `Business: ${business}`, details || 'No extra details.'].filter(Boolean).join('\n\n'),
          website: honeypot,
        }),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-end md:items-center justify-center" role="dialog" aria-modal="true" aria-label={`Order ${item.name}`}>
      <button type="button" aria-label="Close order" onClick={() => setItem(null)} className="absolute inset-0 bg-[rgba(10,13,18,0.6)] backdrop-blur-sm cursor-default" />

      <div
        className="genie-pop relative w-full md:max-w-[480px] max-h-[92vh] overflow-y-auto rounded-t-3xl md:rounded-3xl"
        style={{
          background: 'rgba(30,37,48,0.97)',
          border: '1px solid rgba(244,243,240,0.12)', boxShadow: '0 -20px 60px rgba(0,0,0,0.5)',
        }}
      >
        {/* Product summary */}
        <div className="relative p-6 pb-5" style={{ background: `linear-gradient(165deg, ${item.accent}22 0%, transparent 70%)` }}>
          <button type="button" onClick={() => setItem(null)} aria-label="Close" className="absolute right-4 top-4 rounded-full p-2 text-[#7a8494] hover:text-[#f4f3f0] hover:bg-[rgba(244,243,240,0.08)]">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
          <div className="flex items-center gap-4">
            <div style={{ width: '64px', height: '64px' }} className="shrink-0"><ShopIcon icon={item.icon} scope="order" /></div>
            <div>
              <div className="text-[10px] font-semibold tracking-[0.16em] uppercase" style={{ color: item.accent }}>Your order</div>
              <div className="text-[22px] font-extrabold text-[#f4f3f0] tracking-[-0.02em] leading-tight">{item.name}</div>
              <div className="text-[15px] font-bold text-[#f4f3f0] mt-0.5">{item.price}{item.separately && <span className="ml-2 text-[12px] font-normal text-[#7a8494] line-through">{item.separately}</span>}</div>
            </div>
          </div>
          <ul className="mt-4 flex flex-col gap-1.5">
            {points(item).map((p) => (
              <li key={p} className="flex gap-2 text-[13.5px] text-[rgba(244,243,240,0.8)]"><span style={{ color: item.accent }} aria-hidden="true">✓</span>{p.charAt(0).toUpperCase() + p.slice(1)}</li>
            ))}
          </ul>
        </div>

        {status === 'sent' ? (
          <div className="p-6 pt-2 text-center">
            <div className="text-[18px] font-bold text-[#f4f3f0] mb-1">Got it, thank you!</div>
            <p className="text-[14px] text-[rgba(244,243,240,0.65)] mb-5">I&apos;ll get back to you within 24 hours.</p>
            <button type="button" onClick={() => setItem(null)} className="text-[13px] font-semibold text-[#0891b2] hover:underline">Back to the shop</button>
          </div>
        ) : (
          <form onSubmit={sendWhatsApp} className="p-6 pt-2 flex flex-col gap-3">
            <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div>
              <label htmlFor="order-name" className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7a8494] mb-1.5">Your name *</label>
              <input id="order-name" ref={nameRef} required value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Smith" className={field} style={fieldBorder} autoComplete="name" />
            </div>
            <div>
              <label htmlFor="order-business" className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7a8494] mb-1.5">Business name</label>
              <input id="order-business" value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="Smith Physio" className={field} style={fieldBorder} autoComplete="organization" />
            </div>
            <div>
              <label htmlFor="order-details" className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7a8494] mb-1.5">Anything I should know?</label>
              <textarea id="order-details" value={details} onChange={(e) => setDetails(e.target.value)} rows={3} placeholder="Links, colours, deadlines…" className={`${field} resize-none`} style={fieldBorder} />
            </div>

            {emailMode && (
              <div>
                <label htmlFor="order-email" className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#7a8494] mb-1.5">Your email *</label>
                <input id="order-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alex@example.com" className={field} style={fieldBorder} autoComplete="email" />
              </div>
            )}

            {!emailMode ? (
              <button type="submit" className="mt-1 inline-flex items-center justify-center gap-2.5 font-semibold text-white rounded-xl py-3 transition-colors bg-[#25D366] hover:bg-[#1fb958]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.9-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg>
                Send on WhatsApp
              </button>
            ) : (
              <button type="button" onClick={sendEmail} disabled={status === 'sending'} className="mt-1 inline-flex items-center justify-center font-semibold text-white rounded-xl py-3 bg-[#0891b2] hover:bg-[#0779a0] disabled:opacity-60 transition-colors">
                {status === 'sending' ? 'Sending…' : 'Send by email'}
              </button>
            )}

            {status === 'error' && <p className="text-[13px] text-[#ff7a6b]">Something went wrong. Please try WhatsApp instead.</p>}

            <div className="flex items-center justify-between text-[12.5px]">
              <span className="text-[#7a8494]">I&apos;ll get back to you within 24 hours.</span>
              <button type="button" onClick={() => setEmailMode((m) => !m)} className="font-semibold text-[#0891b2] hover:underline">
                {emailMode ? 'Use WhatsApp' : 'Prefer email?'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
