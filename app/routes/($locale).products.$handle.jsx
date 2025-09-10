import {useLoaderData} from 'react-router';
import {
  getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
} from '@shopify/hydrogen';
import {ProductPrice} from '~/components/ProductPrice';
import {ProductForm} from '~/components/ProductForm';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import { ProductGallery } from '~/components/ProductGallery';
import Pdp_feature from '~/components/Pdp_feature';
import Feature_metafield from '~/components/Feature_metafield';
import MadeBy from '~/sections/MadeBy';
import Meta_tabs from '~/components/Meta_tabs';
import RelatedProducts from '~/components/RelatedProducts';


/**
 * @type {MetaFunction<typeof loader>}
 */
export const meta = ({data}) => {
  return [
    {title: `Hydrogen | ${data?.product.title ?? ''}`},
    {
      rel: 'canonical',
      href: `/products/${data?.product.handle}`,
    },
  ];
};

/**
 * @param {LoaderFunctionArgs} args
 */
export async function loader(args) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 * @param {LoaderFunctionArgs}
 */
async function loadCriticalData({context, params, request}) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Error('Expected product handle to be defined');
  }

  const [{product}] = await Promise.all([
    storefront.query(PRODUCT_QUERY, {
      variables: {handle, selectedOptions: getSelectedProductOptions(request)},
    }),
    // Add other queries here, so that they are loaded in parallel
  ]);

  if (!product?.id) {
    throw new Response(null, {status: 404});
  }

  // ✅ Fetch related products
  const {productRecommendations} = await storefront.query(
    PRODUCT_RECOMMENDATIONS_QUERY,
    {
      variables: {productId: product.id},
    },
  );
  // The API handle might be localized, so redirect to the localized handle
  redirectIfHandleIsLocalized(request, {handle, data: product});

  return {
    product,
    productRecommendations,
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 * @param {LoaderFunctionArgs}
 */
function loadDeferredData({context, params}) {
  // Put any API calls that is not critical to be available on first page render
  // For example: product reviews, product recommendations, social feeds.

  return {};
}

export default function Product() {
  /** @type {LoaderReturnData} */
  const {product, productRecommendations} = useLoaderData();

  // Optimistically selects a variant with given available variant information
  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    getAdjacentAndFirstAvailableVariants(product),
  );

  // Sets the search param to the selected variant without navigation
  // only when no search params are set in the url
  useSelectedOptionInUrlParam(selectedVariant.selectedOptions);

  // Get the product options array
  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  const {title, descriptionHtml} = product;
  

  // Step 1: Get selected color value
const selectedColor = selectedVariant?.selectedOptions?.find(
  (opt) => opt.name.toLowerCase() === 'color'
)?.value?.toLowerCase();

// Step 2: Get all images from product
let galleryImages = product.images?.nodes || [];

// Step 3: Check if altText exists in any image (for filtering)
const hasAltText = galleryImages.some((img) => img.altText);

// Step 4: If altText exists, filter by selectedColor
if (hasAltText && selectedColor) {
  galleryImages = galleryImages.filter((img) =>
    img.altText?.toLowerCase().includes(selectedColor)
  );
}

// Step 5: Move variant.featuredImage to first position if not already there
const featuredImage = selectedVariant?.image;

if (
  featuredImage &&
  !galleryImages.find((img) => img.id === featuredImage.id)
) {
  galleryImages.unshift(featuredImage);
} else if (
  featuredImage &&
  galleryImages[0]?.id !== featuredImage.id
) {
  // Move featured image to first if it's in the list
  galleryImages = [
    featuredImage,
    ...galleryImages.filter((img) => img.id !== featuredImage.id),
  ];
}

// Fallback in case galleryImages is empty
const imagesToShow = galleryImages.length > 0
  ? galleryImages
  : [product.images?.nodes[0]];


  return (
    <div className="w-full">
    <section className='mb-20 px-3 md:px-5 lg:mt-6'>
    <div className="product md:grid md:grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[2fr_1fr] gap-4 lg:gap-16">
    <div className='relative md:
    md:flex w-full md:flex-col gap-5 lg:sticky lg:overflow-hidden'>
           <ProductGallery images={imagesToShow} />
  </div>
      <div className="hiddenScroll sticky top-16 h-fit flex w-full flex-col gap-8 pt-8 md:max-w-md lg:pb-4">
        <h1 className='text-3xl font-ppbold uppercase'>{title}</h1>
        <div className='text-sm max-w-sm text-gray-web'>
           <div dangerouslySetInnerHTML={{__html: descriptionHtml}} />
        </div>
         
        <ProductPrice
          price={selectedVariant?.price}
          compareAtPrice={selectedVariant?.compareAtPrice}
          className="text-xl font-ppbold"
          />
     
        <ProductForm
          productOptions={productOptions}
          selectedVariant={selectedVariant}
        />
        <Pdp_feature />
      <div className='border-t'></div>
      </div>
      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: selectedVariant?.price.amount || '0',
              vendor: product.vendor,
              variantId: selectedVariant?.id || '',
              variantTitle: selectedVariant?.title || '',
              quantity: 1,
            },
          ],
        }}
      />
    </div>
   
    </section>
     <Feature_metafield product={product}/>
      <Meta_tabs product={product} />
       <RelatedProducts products={productRecommendations} />
       <MadeBy />
   
    </div>
  );
}


const PRODUCT_RECOMMENDATIONS_QUERY = `#graphql
  query productRecommendations($productId: ID!) {
  productRecommendations(productId: $productId) {
    id
    title
    handle
    featuredImage {
      url
      altText
    }
    images(first: 2) {
      edges {
        node {
          url
          altText
        }
      }
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    variants(first: 20) {
                nodes {
                  id
                  image {
                    url
                    altText
                  }
                  selectedOptions {
                    name
                    value
                  }
                }
              }
      options {
      name
      values
    }
  }
}
`;



const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    availableForSale
    compareAtPrice {
      amount
      currencyCode
    }
    id
    image {
      __typename
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    product {
      title
      handle
    }
    selectedOptions {
      name
      value
    }
    sku
    title
    unitPrice {
      amount
      currencyCode
    }
  }
`;


const PRODUCT_FRAGMENT = `#graphql
  fragment Product on Product {
    id
    title
    vendor
    handle
    descriptionHtml
    description
    images(first: 20) {
      nodes {
        id
        url
        altText
        width
        height
      }
    }
    encodedVariantExistence
    encodedVariantAvailability
    options {
      name
      optionValues {
        name
        firstSelectableVariant {
          ...ProductVariant
        }
        swatch {
          color
          image {
            previewImage { url }
          }
        }
      }
    }
    selectedOrFirstAvailableVariant(
      selectedOptions: $selectedOptions 
      ignoreUnknownOptions: true 
      caseInsensitiveMatch: true
    ) {
      ...ProductVariant
    }
    adjacentVariants(selectedOptions: $selectedOptions) {
      ...ProductVariant
    }
    seo {
      description
      title
    }
    
    metafield(namespace: "custom", key: "color_content_blocks") {
      references(first: 10) {
        edges {
          node {
            ... on Metaobject {
              id
              type
              handle
              colorName: field(key: "color_name") { value }
              contentBlocks: field(key: "content") {
                references(first: 10) {
                  edges {
                    node {
                      ... on Metaobject {
                        id
                        type
                        handle
                        title: field(key: "title") { value }
                        description: field(key: "description") { value }
                        images: field(key: "image") {
                          references(first: 5) {
                            edges {
                              node {
                                ... on MediaImage {
                                  id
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
                }
              }
            }
          }
        }
      }
    }
       metafields(identifiers: [
      {namespace: "product_tabs", key: "fabric"},
      {namespace: "product_tabs", key: "fabric_technology"},
      {namespace: "product_tabs", key: "product_features"},
      {namespace: "product_tabs", key: "size_guide"},
      {namespace: "product_tabs", key: "sustainability"},
      {namespace: "product_tabs", key: "composition_care"}
    ]) {
      key
      value
    }
  }

  ${PRODUCT_VARIANT_FRAGMENT}
`;








const PRODUCT_QUERY = `#graphql
  query Product(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
    $selectedOptions: [SelectedOptionInput!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...Product
    }
  }
  ${PRODUCT_FRAGMENT}
`;

/** @typedef {import('@shopify/remix-oxygen').LoaderFunctionArgs} LoaderFunctionArgs */
/** @template T @typedef {import('react-router').MetaFunction<T>} MetaFunction */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
