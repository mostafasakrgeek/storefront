import Logo from '@/assets/PayskyLogo.png';
import codIcon from '@/assets/CARD ON DELIVERY.svg';
import cashOnDeliveryIcon from '@/assets/CASH ON DELIVERY.svg';
import yallaIcon from '@/assets/yalla.svg';
import unionPayIcon from '@/assets/unionpay.svg';
import amexIcon from '@/assets/americanExpress.svg';
import visaIcon from '@/assets/Visa.svg';
import c2p from '@/assets/c2p.svg';
import mastercardIcon from '@/assets/Mastercard.svg';
import tabby from '@/assets/tabby.svg';
import tamara from '@/assets/tamara.svg';
import Image from 'next/image';
import { fetchFooterItems } from './api/Menus';
import { LinkWithLoading } from '@/shared/ui/LinkWithLoading';

const paymentMethods = [
  { src: mastercardIcon, alt: 'Mastercard', className: 'h-6 w-auto' },
  { src: c2p, alt: 'Mada', className: 'h-4 w-auto' },
  { src: visaIcon, alt: 'VISA', className: 'h-4 w-auto' },
  { src: amexIcon, alt: 'American Express', className: 'h-4.5 w-auto' },
  { src: unionPayIcon, alt: 'UnionPay', className: 'h-6 w-auto' },
  { src: yallaIcon, alt: 'Yalla', className: 'h-5 w-auto' },
  { src: tabby, alt: 'tabby', className: 'h-6 w-auto' },
  { src: tamara, alt: 'tamara', className: 'h-4 w-auto' },
  { src: cashOnDeliveryIcon, alt: 'Cash on Delivery', className: 'h-6 w-auto' },
  { src: codIcon, alt: 'Card on Delivery', className: 'h-6 w-auto' },
];

export async function Footer({ tenantId }: { tenantId?: string }) {
  const footerMenus = await fetchFooterItems(tenantId);

  // Filter only active menus with location 'footer'
  const activeFooterMenus = footerMenus.filter(
    (menu) => menu.is_active === 1 && menu.location === 'footer'
  );
  return (
    <>
      <footer id="storefront-footer" className="w-full rounded-t-2xl overflow-hidden">
        {/* TOP SECTION — Logo + Site Links */}
        <div className="bg-black px-4 py-6 md:px-12 lg:px-[60px] md:py-[26px] text-white">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-8">
            <div className="flex sm:justify-start md:order-2">
              <LinkWithLoading href="/" className="inline-block cursor-pointer">
                <Image src={Logo} alt="Logo" className="w-[110px]" />
              </LinkWithLoading>
            </div>

            {/* Footer Links Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-8 flex-1 md:order-1">
              {activeFooterMenus.map((menu) => (
                <div key={menu.id} className="flex flex-col gap-2 md:gap-3">
                  <h6 className="text-white font-bold text-base md:text-lg">{menu.label}</h6>
                  <ul className="space-y-2">
                    {menu.items?.map((item) => (
                      <li key={item.id}>
                        <LinkWithLoading
                          href={item.slug}
                          className="text-xs md:text-sm font-normal text-white hover:text-accent"
                        >
                          {item.title}
                        </LinkWithLoading>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Copyrights & Payment Methods */}
        <div className="bg-[var(--color-background)] flex flex-col md:flex-row items-center justify-between gap-4 py-4 md:py-5 px-4 md:px-12 lg:px-[50px]">
          <div className="flex flex-col gap-2">
            <p className="text-xs text-[car(--color-primary)] font-semibold">Ways to pay</p>
            <div className="flex items-center gap-4 md:gap-6 flex-wrap justify-center md:justify-end max-w-full">
              {paymentMethods.map((item) => (
                <Image
                  key={item.alt}
                  src={item.src}
                  alt={item.alt}
                  className={item.className}
                  width={60}
                  height={24}
                />
              ))}
            </div>
          </div>
          <p className="text-xs text-[var(--color-text-primary)] font-normal text-center md:text-left underline">
            @ {new Date().getFullYear()} PaySky.io in the Republic of South Africa. All rights
            reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
