import type { Route } from './+types/api.newsletter';

export async function action({ request }: Route.ActionArgs) {
    if (request.method !== 'POST') {
        return { error: 'Method not allowed', status: 405 };
    }

    try {
        const formData = await request.formData();
        const email = formData.get('email');

        if (!email || typeof email !== 'string' || !email.includes('@')) {
            return { error: 'Invalid email address', status: 400 };
        }

        // TODO: Integrate with your email service provider
        // Examples: Klaviyo, Mailchimp, SendGrid, etc.
        // For now, we'll just log it (for development only)
        // eslint-disable-next-line no-console
        console.log('Newsletter subscription:', email);

        // Example integration with Shopify Customer API (optional)
        // const {customerAccount} = context;
        // await customerAccount.mutate(CREATE_CUSTOMER_MUTATION, {
        //   variables: {email}
        // });

        return {
            success: true,
            message: 'Successfully subscribed to newsletter',
            status: 200,
        };
    } catch (error) {
        console.error('Newsletter subscription error:', error);
        return {
            error: 'Failed to subscribe. Please try again.',
            status: 500,
        };
    }
}
