import { useLoaderData} from 'react-router';



import Hero from '~/sections/Hero';
import Featured_collection from '~/sections/Featured_collection';
import AsSeenIn from '~/sections/AsSeenIn';
import MadeBy from '~/sections/MadeBy';
import CollectionList from '~/sections/CollectionList';
import Feature_blogs from '~/sections/Feature_blogs';

export const meta = () => {
  return [{title: 'Jeet_weby | Home'}];
};



/**
 * Single loader function
 */
export async function loader({context}) {
  // fetch sab parallel me chalayenge
  const [ menCollection, collectionsList, featuredBlogs] = await Promise.all([
    context.storefront.query(MEN_COLLECTION_QUERY, {
      variables: {handle: "men"},
    }),
    context.storefront.query(COLLECTIONS_LIST_QUERY, {
      variables: { first: 6 }, 
    }),
     context.storefront.query(FEATURED_BLOGS_QUERY),
    
  ]);

  return {
    menCollection: menCollection.collectionByHandle,
     collectionsList : collectionsList.collections.edges.map(edge => edge.node),
    featuredBlogs: featuredBlogs.blog.articles.edges.map(edge => edge.node),
  };
}

export default function Homepage() {
  const {menCollection, collectionsList, featuredBlogs } = useLoaderData();

  return (
    <div className="home index">
      <Hero />
      <Featured_collection collection={menCollection} /> 
      <AsSeenIn />
      <MadeBy />
      <CollectionList collections={collectionsList}/>
      <Feature_blogs blogs={featuredBlogs} />
    </div>
  );
}






const MEN_COLLECTION_QUERY = `#graphql
  query CollectionByHandle($handle: String!) {
    collectionByHandle(handle: $handle) {
      id
      title
      handle   
      products(first: 10, reverse: true) {
        edges {
          node {
            id
            title
            handle   
            featuredImage {
              url
              altText
            }
              images(first: 20) {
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
      }
    }
  }
`;

  const COLLECTIONS_LIST_QUERY = `#graphql
    query CollectionsList($first: Int!) {
      collections(first: $first) {
        edges {
          node {
            id
            title
            handle
            image {
              url
              altText
            }
           metafield(namespace: "custom", key: "hover_image") {
          id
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
  `;

const FEATURED_BLOGS_QUERY = `#graphql
  query FeaturedBlogs {
    blog(handle: "news") {
      id
      title
      handle
      articles(first: 4) {
        edges {
          node {
            id
            title
            handle
            image {
              url
              altText
            }
          }
        }
      }
    }
  }
`;




