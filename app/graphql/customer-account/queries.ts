// Placeholder for customer account GraphQL queries
// Add your customer account API queries here

export const CUSTOMER_QUERY = `#graphql
  query Customer {
    customer {
      id
      emailAddress {
        emailAddress
      }
      firstName
      lastName
    }
  }
`;
