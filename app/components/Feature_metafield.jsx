import {Image} from '@shopify/hydrogen';

export default function Feature_metafield({ product }) {
  const selectedColor = product.selectedOrFirstAvailableVariant?.selectedOptions?.find(
    (opt) => opt.name.toLowerCase() === "color"
  )?.value;

  // All color blocks
  const colorBlocksEdges = product?.metafield?.references?.edges || [];

  // Filter by selected color
  const colorBlocks = selectedColor
    ? colorBlocksEdges.filter(
        ({ node }) =>
          node.colorName?.value.toLowerCase() === selectedColor.toLowerCase()
      )
    : colorBlocksEdges;

  if (!colorBlocks.length) return null;

  return (
   <section className='relative'>
     <div className="section-px my-15 lg:my-20">
      {colorBlocks.map(({ node: colorBlock }) => {
        const contentItems = colorBlock?.contentBlocks?.references?.edges || [];

        return (
          <div key={colorBlock.handle}>
            <h2 className="text-xl font-ppbold capitalize mb-6 lg:mb-11">
             Product Features
            </h2>

            <div className=" grid grid-cols-4 gap-8 lg:gap-4">
           
              {contentItems.map(({ node: item }, idx) => {
                const rawTitle = item?.title?.value || "";
                const title = (() => {
                  try {
                    const arr = JSON.parse(rawTitle);
                    return Array.isArray(arr) ? arr[0] : rawTitle;
                  } catch {
                    return rawTitle;
                  }
                })();

                const desc = item?.description?.value || "";
                const images =
                  item?.images?.references?.edges?.map(({ node }) => node) || [];

                return (
                  <div key={item?.handle || item?.id || idx} className='col-span-4 md:col-span-2 lg:col-span-1'>
                     <div  className="relative flex flex-col gap-6">
                   
                    <div className="mt-2 md:flex md:flex-wrap gap-4">
                      {images.map((imgNode, i) => (
                       <Image
                          key={i}
                          src={imgNode?.image?.url}
                          alt={imgNode?.image?.altText || title}
                          aspectRatio="4/5"
                          className="w-full object-cover rounded fade-in"
                           sizes="(min-width: 45em) 400px, 100vw"
                          loading='lazy'
                        />
                      ))}
                    </div>
                    <div>
                     {title && <h3 className="text-sm font-semibold mb-1.5">{title}</h3>}
                    {desc && <p className="text-gray-700 text-sm">{desc}</p>}
                    </div>
                    
                  </div>
                  </div>
                 
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
   </section>
  );
}
