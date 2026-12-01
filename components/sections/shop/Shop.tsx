import ShopDesktop from '@/components/sections/shop/ShopDesktop';
import ShopMobile from '@/components/sections/shop/ShopMobile';

/** Marketplace section: bento storefront of top sellers + website-build power-ups. */
export default function Shop() {
  return (
    <section id="shop" className="max-w-[1200px] mx-auto">
      <ShopMobile />
      <ShopDesktop />
    </section>
  );
}
