import {Suspense} from 'react';
import {Await, NavLink} from 'react-router';
import Newsletter from './Newsletter';
import SocialLinks from './SocialLinks';

/**
 * @param {FooterProps}
 */
export function Footer({footer: footerPromise, header, publicStoreDomain}) {
  return (
    <Suspense>
      <Await resolve={footerPromise}>
        {(footer) => (
          <footer className="footer section-px border-t relative overflow-hidden border-white/10 pt-20">
         <div className='absolute top-0 right-0 left-0 m-auto flex h-2/4 w-full justify-end'>
          <div className='relative w-2/4'>
            <img 
            src="/images/footer-bg.avif"
             alt=""
             className='pointer-events-none absolute inset-0 object-top opacity-10'
              />
          </div>
         </div>
          <div className='grid grid-cols-12 relative z-10 items-start gap-5 gap-y-15 md:gap-y-20'>
          <div className='flex flex-col gap-5 text-white md:gap-7 col-span-6 lg:col-span-3'>
             {footer?.menu1 && (
              
                <FooterMenu
                  title={footer.menu1?.title}
                  menu={footer.menu1}
                  primaryDomainUrl={header.shop.primaryDomain.url}
                  publicStoreDomain={publicStoreDomain}
                />
              )}
              </div>
                 <div className='flex flex-col gap-5 text-white md:gap-7 col-span-6 lg:col-span-3'>
              {footer?.menu2 && (
                <FooterMenu
                  title={footer.menu2?.title}
                  menu={footer.menu2}
                  primaryDomainUrl={header.shop.primaryDomain.url}
                  publicStoreDomain={publicStoreDomain}
                />
              )}
              </div>
                 <div className='flex flex-col gap-5 text-white md:gap-7 col-span-6 lg:col-span-3'>
              {footer?.menu3 && (
                <FooterMenu
                  title={footer.menu3?.title}
                  menu={footer.menu3}
                  primaryDomainUrl={header.shop.primaryDomain.url}
                  publicStoreDomain={publicStoreDomain}
                />
              )}
              </div>
               
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 500 500" fill="none" className="footer-svg col-span-1 hidden h-auto w-12 justify-self-end lg:block" preserveAspectRatio="xMinYMid meet"><path fill="currentColor" d="m500,375c0,23.01-18.66,41.67-41.67,41.67s-41.67,18.66-41.67,41.67-18.66,41.67-41.67,41.67-41.67-18.66-41.67-41.67,18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67-41.67-18.66-41.67-41.67,18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67-41.67-18.66-41.67-41.67-18.66-41.67-41.67-41.67-41.67,18.66-41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67-18.66,41.67-41.67,41.67-41.67,18.66-41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67-18.66,41.67-41.67,41.67-41.67,18.66-41.67,41.67-18.66,41.67-41.67,41.67-41.67-18.66-41.67-41.67,18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67-41.67-18.66-41.67-41.67,18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67-41.67-18.66-41.67-41.67-18.66-41.67-41.67-41.67-41.67,18.66-41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67-18.66,41.67-41.67,41.67-41.67,18.66-41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67-18.66,41.67-41.67,41.67-41.67,18.66-41.67,41.67-18.66,41.67-41.67,41.67S0,481.34,0,458.33s18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67S0,314.67,0,291.67s18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67-18.66-41.67-41.67-41.67S0,148.01,0,125s18.66-41.67,41.67-41.67,41.67-18.66,41.67-41.67S101.99,0,125,0s41.67,18.66,41.67,41.67,18.66,41.67,41.67,41.67,41.67-18.66,41.67-41.67S268.66,0,291.67,0s41.67,18.66,41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67-18.66,41.67-41.67,41.67-41.67,18.66-41.67,41.67,18.66,41.67,41.67,41.67,41.67,18.66,41.67,41.67Z"></path><circle fill="currentColor" cx="458.33" cy="41.67" r="41.67"></circle></svg>
              <div className='col-span-6 lg:col-span-4 flex flex-col gap-5 md:gap-7'>
              <h3 className="whitespace-pre-wrap text-lg font-ppbold text-white">Follow Us</h3>
             <ul className='flex flex-wrap text-white gap-4 text-[20px]'>
             <SocialLinks />
             </ul>
             </div>
             <div className='col-span-12 flex flex-col gap-5 md:col-span-8 md:gap-7 lg:col-span-5'>
                <h3 className="whitespace-pre-wrap text-lg font-ppbold text-white">Join our newsletter</h3>
                <Newsletter />
              </div>
              <div className='col-span-12 flex grid-flow-row grid-cols-3 flex-col-reverse justify-start gap-5 border-t border-white/10 py-10 text-left lg:grid lg:items-center lg:gap-4'>
              <div className='flex justify-between self-stretch border-t border-white/10 pt-8 lg:border-0 lg:pt-0'>
                <div className='flex items-baseline gap-3 self-center pr-3 text-p2 text-gray-web xs:text-p3'>
                  <span><span>© 2025 Manors Golf Apparel.</span></span>
                </div>
              </div>
            </div>
              </div>
             
             
            
           
          </footer>
        )}
      </Await>
    </Suspense>
  );
}

/**
 * @param {{
 *   menu: FooterQuery['menu'];
 *   primaryDomainUrl: FooterProps['header']['shop']['primaryDomain']['url'];
 *   publicStoreDomain: string;
 * }}
 */
function FooterMenu({title, menu, primaryDomainUrl, publicStoreDomain}) {
  return (
    <div>
      {title && (
        <h3 className="text-lg font-ppbold mb-4 text-white">{title}</h3>
      )}
      <nav className="text-p4 flex flex-col items-start gap-3 md:gap-4" role="navigation">
        {(menu || FALLBACK_FOOTER_MENU).items.map((item) => {
          if (!item.url) return null;
          const url =
            item.url.includes('myshopify.com') ||
            item.url.includes(publicStoreDomain) ||
            item.url.includes(primaryDomainUrl)
              ? new URL(item.url).pathname
              : item.url;

          const isExternal = !url.startsWith('/');
          return isExternal ? (
            <a
              href={url}
              key={item.id}
              rel="noopener noreferrer"
              target="_blank"
              className="text-sm font-pprg text-gray-300 hover:text-white"
            >
              {item.title}
            </a>
          ) : (
            <NavLink
              end
              key={item.id}
              prefetch="intent"
              style={activeLinkStyle}
              to={url}
              className="text-sm font-pprg text-gray-300 hover:text-white"
            >
              {item.title}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}


const FALLBACK_FOOTER_MENU = {
  id: 'gid://shopify/Menu/199655620664',
  items: [
    {
      id: 'gid://shopify/MenuItem/461633060920',
      resourceId: 'gid://shopify/ShopPolicy/23358046264',
      tags: [],
      title: 'Privacy Policy',
      type: 'SHOP_POLICY',
      url: '/policies/privacy-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633093688',
      resourceId: 'gid://shopify/ShopPolicy/23358013496',
      tags: [],
      title: 'Refund Policy',
      type: 'SHOP_POLICY',
      url: '/policies/refund-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633126456',
      resourceId: 'gid://shopify/ShopPolicy/23358111800',
      tags: [],
      title: 'Shipping Policy',
      type: 'SHOP_POLICY',
      url: '/policies/shipping-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633159224',
      resourceId: 'gid://shopify/ShopPolicy/23358079032',
      tags: [],
      title: 'Terms of Service',
      type: 'SHOP_POLICY',
      url: '/policies/terms-of-service',
      items: [],
    },
  ],
};

/**
 * @param {{
 *   isActive: boolean;
 *   isPending: boolean;
 * }}
 */
function activeLinkStyle({isActive, isPending}) {
  return {
    fontWeight: isActive ? 'normal' : undefined,
    color: isPending ? 'grey' : 'white',
  };
}

/**
 * @typedef {Object} FooterProps
 * @property {Promise<FooterQuery|null>} footer
 * @property {HeaderQuery} header
 * @property {string} publicStoreDomain
 */

/** @typedef {import('storefrontapi.generated').FooterQuery} FooterQuery */
/** @typedef {import('storefrontapi.generated').HeaderQuery} HeaderQuery */
