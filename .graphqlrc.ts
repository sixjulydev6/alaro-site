import type {IGraphQLConfig} from 'graphql-config';
import {getSchema as hydrogenSchema} from '@shopify/hydrogen-codegen';

// Schema paths are read as glob patterns: escape glob characters such as the parentheses in a folder
// name like "alaro home (Copy)", or codegen cannot find the schema.
const getSchema = (api: Parameters<typeof hydrogenSchema>[0]) =>
  hydrogenSchema(api).replace(/([()[\]{}!*?])/g, '\\$1');

/**
 * GraphQL Config
 * @see https://the-guild.dev/graphql/config/docs/user/usage
 * @type {IGraphQLConfig}
 */
const graphqlConfig: IGraphQLConfig = {
  projects: {
    default: {
      schema: getSchema('storefront'),
      documents: [
        './*.{ts,tsx,js,jsx}',
        './app/**/*.{ts,tsx,js,jsx}',
        '!./app/graphql/customer-account/**/*.{ts,tsx,js,jsx}',
      ],
    },

    customer: {
      schema: getSchema('customer-account'),
      documents: ['./app/graphql/customer-account/*.{ts,tsx,js,jsx}'],
    },

    // Add your own GraphQL projects here for CMS, Shopify Admin API, etc.
  },
};

export default graphqlConfig;
