import { useState } from 'react';
import { Link } from 'react-router';
import { Image, Money } from '@shopify/hydrogen';
import { useVariantUrl } from '~/lib/variants';

export function ProductItem({ product, loading }) {
  const variantUrl = useVariantUrl(product.handle);
  const featuredImage = product.featuredImage;
  const secondImage = product.images?.edges?.[1]?.node;

  // Separate state for swatch hover and card hover
  const [hoveredImageFromSwatch, setHoveredImageFromSwatch] = useState(null);
  const [hoveredImageFromCard, setHoveredImageFromCard] = useState(null);

  // Unique swatches filtering logic (as before)
  const seenColors = new Set();
  const uniqueSwatches = product.variants?.nodes
    ?.map((variant) => {
      const colorOption = variant.selectedOptions?.find(
        (option) =>
          option.name.toLowerCase() === 'color' || option.name.toLowerCase() === 'colour'
      );
      if (!colorOption) return null;

      if (seenColors.has(colorOption.value.toLowerCase())) return null;
      seenColors.add(colorOption.value.toLowerCase());

      return {
        color: colorOption.value,
        variant,
      };
    })
    .filter(Boolean);

  // Decide which image to show based on hover state priority
  const mainImage = hoveredImageFromSwatch || hoveredImageFromCard || featuredImage;

  return (
    <Link
      className="product-item slider group block relative"
      key={product.id}
      prefetch="intent"
      to={variantUrl}
      onMouseEnter={() => setHoveredImageFromCard(secondImage)}
      onMouseLeave={() => setHoveredImageFromCard(null)}
    >
      {/* Main Product Image */}
      {mainImage && (
        <Image
          alt={mainImage.altText || product.title}
          aspectRatio="4/5"
          className="aspect-auto transition-opacity duration-300"
          data={mainImage}
          loading={loading}
          sizes="(min-width: 45em) 400px, 100vw"
        />
      )}

      {/* Product Info */}
      <div className="pt-2.5">
        <h4 className="font-ppbold text-sm">{product.title}</h4>
        <small>
          <Money data={product.priceRange.minVariantPrice} />
        </small>

        {/* Swatches */}
        {uniqueSwatches.length > 0 && (
          <div className="flex gap-1 mt-2">
            {uniqueSwatches.map(({ color, variant }, i) => {
              const swatchImage = variant.image || featuredImage;
              const backgroundColor = color.toLowerCase();

              return (
                <button
                  key={i}
                  type="button"
                  title={color}
                  onMouseEnter={() => setHoveredImageFromSwatch(swatchImage)}
                  onMouseLeave={() => setHoveredImageFromSwatch(null)}
                  className="w-4 h-4 rounded-full border border-gray-300 hover:border-black transition"
                  style={{ backgroundColor }}
                />
              );
            })}
          </div>
        )}
      </div>
    </Link>
  );
}
