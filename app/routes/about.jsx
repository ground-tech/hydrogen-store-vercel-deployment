import {useLoaderData} from 'react-router';

import HeroBanner from '~/sections/HeroBanner';

import Image_text from '~/sections/Image_text';

export async function loader({context}) {
const pageId = 'gid://shopify/Page/121805701350'; 

  const PAGE_QUERY = `#graphql
    query PageMetaobjects($pageId: ID!) {
      page(id: $pageId) {
        title
        aboutUs: metafield(namespace: "custom", key: "about_us") {
          reference {
            ... on Metaobject {
              type
              handle
              fields {
                key
                value
                reference {
                  ... on MediaImage {
                    image {
                      url
                      altText
                    }
                  }
                }
              }
            }
          }
        }
        heroBanner: metafield(namespace: "custom", key: "hero_banner") {
          reference {
            ... on Metaobject {
              type
              handle
              fields {
                key
                value
                reference {
                  ... on MediaImage {
                    image {
                      url
                      altText
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `;


  const response = await context.storefront.query(PAGE_QUERY, {
     variables: { pageId },
  });

  if (!response?.page) {
    throw new Response('About page not found', {status: 404});
  }

  return {
    page: response.page,
  };
}

export default function AboutPage() {
  const {page} = useLoaderData();

   const aboutUsMetaobject = page?.aboutUs?.reference;
  const heroBannerMetaobject = page?.heroBanner?.reference;

  const getValue = (fields, key) =>
    fields.find((f) => f.key.toLowerCase() === key.toLowerCase())?.value;

  const getImage = (fields, key) =>
    fields.find((f) => f.key.toLowerCase() === key.toLowerCase())?.reference?.image;

  // About Us fields
  const aboutFields = aboutUsMetaobject?.fields || [];
  const aboutTitle = getValue(aboutFields, 'titile'); // Note: spelling "title" fix
  const aboutDescription = getValue(aboutFields, 'description');
  const aboutImage = getImage(aboutFields, 'image');

  // Hero Banner fields
  const heroFields = heroBannerMetaobject?.fields || [];
  const heroHeading = getValue(heroFields, 'heading');
  const heroCtaText = getValue(heroFields, 'ctaText');
  const heroCtaUrl = getValue(heroFields, 'cta_url');
  const heroBgDesktop = getImage(heroFields, 'bg_desktop');
  const heroBgMobile = getImage(heroFields, 'bg_mobile');

  return (

   <>
   <HeroBanner
    heading={heroHeading}
        ctaText={heroCtaText}
        ctaUrl={heroCtaUrl}
        bgDesktop={heroBgDesktop}
        bgMobile={heroBgMobile}
         />
   <Image_text title={aboutTitle} description={aboutDescription} image={aboutImage} />
   </>
  );
}
