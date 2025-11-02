import { Await, useLoaderData } from 'react-router';
import { Suspense } from 'react';
import type { Route } from './+types/cart';
import { CartForm, type CartQueryDataReturn } from '@shopify/hydrogen';
import { CartMain } from '~/components/CartMain';

export const meta: Route.MetaFunction = () => {
    return [{ title: `Cart` }];
};

export async function action({ request, context }: Route.ActionArgs) {
    const { cart } = context;
    const formData = await request.formData();
    const { action, inputs } = CartForm.getFormInput(formData);

    if (!action) {
        throw new Error('No action provided');
    }

    let status = 200;
    let result: CartQueryDataReturn;

    switch (action) {
        case CartForm.ACTIONS.LinesAdd:
            result = await cart.addLines(inputs.lines);
            break;
        case CartForm.ACTIONS.LinesUpdate:
            result = await cart.updateLines(inputs.lines);
            break;
        case CartForm.ACTIONS.LinesRemove:
            result = await cart.removeLines(inputs.lineIds);
            break;
        case CartForm.ACTIONS.DiscountCodesUpdate: {
            const formDiscountCode = inputs.discountCode;

            // User inputted discount code
            const discountCodes = formDiscountCode ? [formDiscountCode] : [];

            // Combine discount codes already applied on cart
            discountCodes.push(...inputs.discountCodes);

            result = await cart.updateDiscountCodes(discountCodes);
            break;
        }
        case CartForm.ACTIONS.BuyerIdentityUpdate:
            result = await cart.updateBuyerIdentity({
                ...inputs.buyerIdentity,
            });
            break;
        default:
            throw new Error(`Invalid action: ${action}`);
    }

    const cartId = result.cart.id;
    const headers = cart.setCartId(result.cart.id);
    const { cart: cartResult, errors, warnings } = result;

    const redirectTo = formData.get('redirectTo') ?? null;
    if (typeof redirectTo === 'string') {
        status = 303;
        headers.set('Location', redirectTo);
    }

    return {
        cart: cartResult,
        errors,
        warnings,
        analytics: {
            cartId,
        },
    };
}

export async function loader({ context }: Route.LoaderArgs) {
    const { cart } = context;
    return {
        cart: cart.get(),
    };
}

export default function Cart() {
    const { cart } = useLoaderData<typeof loader>();

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-16 py-8 md:py-12">
                <h1 className="text-3xl md:text-4xl font-display font-bold mb-8 text-foreground">
                    Shopping Cart
                </h1>
                <Suspense fallback={<p>Loading cart ...</p>}>
                    <Await
                        resolve={cart}
                        errorElement={<div>An error occurred loading cart</div>}
                    >
                        {(cart) => {
                            return <CartMain layout="page" cart={cart} />;
                        }}
                    </Await>
                </Suspense>
            </div>
        </div>
    );
}
