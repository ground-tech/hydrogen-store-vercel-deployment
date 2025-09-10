import {CartForm, Image} from '@shopify/hydrogen';
import {useVariantUrl} from '~/lib/variants';
import {Link} from 'react-router';
import {ProductPrice} from './ProductPrice';
import {useAside} from './Aside';
import { MdOutlineDelete } from "react-icons/md";

/**
 * A single line item in the cart. It displays the product image, title, price.
 * It also provides controls to update the quantity or remove the line item.
 * @param {{
 *   layout: CartLayout;
 *   line: CartLine;
 * }}
 */
export function CartLineItem({layout, line}) {
  const {id, merchandise} = line;
  const {product, title, image, selectedOptions} = merchandise;
  const lineItemUrl = useVariantUrl(product.handle, selectedOptions);
  const {close} = useAside();

  return (
    <li key={id} className="flex gap-4 border-t pt-5 first:border-none first:pt-0 ">
      {image && (
        <Image
          alt={title}
          aspectRatio="4/5"
          data={image}
          height={100}
          loading="lazy"
          width={100}
        />
      )}

      <div className='flex flex-col gap-0.5'>
        <Link
          prefetch="intent"
          to={lineItemUrl}
          onClick={() => {
            if (layout === 'aside') {
              close();
            }
          }}
        >
          <p className='text-xm font-ppbold'>
            {product.title}
          </p>
        </Link>
       
        <ul>
          {selectedOptions.map((option) => (
            <li key={option.name}>
              <small>
                {option.name}: {option.value}
              </small>
            </li>
          ))}
        </ul>
        <CartLineQuantity line={line} />
      </div>
       <ProductPrice price={line?.cost?.totalAmount}  className="text-sm"/>
    </li>
  );
}

/**
 * Provides the controls to update the quantity of a line item in the cart.
 * These controls are disabled when the line item is new, and the server
 * hasn't yet responded that it was successfully added to the cart.
 * @param {{line: CartLine}}
 */
function CartLineQuantity({line}) {
  if (!line || typeof line?.quantity === 'undefined') return null;
  const {id: lineId, quantity, isOptimistic} = line;
  const prevQuantity = Number(Math.max(0, quantity - 1).toFixed(0));
  const nextQuantity = Number((quantity + 1).toFixed(0));

  return (
    <div className="flex items-center gap-3">
  {/* Quantity box */}
  <div className="flex items-center border rounded-md px-3 py-1">
    <CartLineUpdateButton lines={[{id: lineId, quantity: prevQuantity}]}>
      <button
        aria-label="Decrease quantity"
        disabled={quantity <= 1 || !!isOptimistic}
        name="decrease-quantity"
        value={prevQuantity}
        className="px-2 text-lg"
      >
        &minus;
      </button>
    </CartLineUpdateButton>

    <span className="px-3 text-base">{quantity}</span>

    <CartLineUpdateButton lines={[{id: lineId, quantity: nextQuantity}]}>
      <button
        aria-label="Increase quantity"
        name="increase-quantity"
        value={nextQuantity}
        disabled={!!isOptimistic}
        className="px-2 text-lg"
      >
        +
      </button>
    </CartLineUpdateButton>
  </div>

  {/* Delete button */}
  <CartLineRemoveButton lineIds={[lineId]} disabled={!!isOptimistic}>
    <button
      aria-label="Remove item"
      className="border rounded-md p-2 hover:bg-gray-100"
    >
      🗑
    </button>
  </CartLineRemoveButton>
</div>

  );
}

/**
 * A button that removes a line item from the cart. It is disabled
 * when the line item is new, and the server hasn't yet responded
 * that it was successfully added to the cart.
 * @param {{
 *   lineIds: string[];
 *   disabled: boolean;
 * }}
 */
function CartLineRemoveButton({lineIds, disabled}) {
  return (
    <CartForm
      fetcherKey={getUpdateKey(lineIds)}
      route="/cart"
      action={CartForm.ACTIONS.LinesRemove}
      inputs={{lineIds}}
    >
      <button disabled={disabled} type="submit">
        <MdOutlineDelete />
      </button>
    </CartForm>
  );
}

/**
 * @param {{
 *   children: React.ReactNode;
 *   lines: CartLineUpdateInput[];
 * }}
 */
function CartLineUpdateButton({children, lines}) {
  const lineIds = lines.map((line) => line.id);

  return (
    <CartForm
      fetcherKey={getUpdateKey(lineIds)}
      route="/cart"
      action={CartForm.ACTIONS.LinesUpdate}
      inputs={{lines}}
    >
      {children}
    </CartForm>
  );
}

/**
 * Returns a unique key for the update action. This is used to make sure actions modifying the same line
 * items are not run concurrently, but cancel each other. For example, if the user clicks "Increase quantity"
 * and "Decrease quantity" in rapid succession, the actions will cancel each other and only the last one will run.
 * @returns
 * @param {string[]} lineIds - line ids affected by the update
 */
function getUpdateKey(lineIds) {
  return [CartForm.ACTIONS.LinesUpdate, ...lineIds].join('-');
}

/** @typedef {OptimisticCartLine<CartApiQueryFragment>} CartLine */

/** @typedef {import('@shopify/hydrogen/storefront-api-types').CartLineUpdateInput} CartLineUpdateInput */
/** @typedef {import('~/components/CartMain').CartLayout} CartLayout */
/** @typedef {import('@shopify/hydrogen').OptimisticCartLine} OptimisticCartLine */
/** @typedef {import('storefrontapi.generated').CartApiQueryFragment} CartApiQueryFragment */
