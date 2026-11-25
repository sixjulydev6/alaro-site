/**
 * Storefront API queries for the alaro pages. Prices, variants, options, images and content all come from here;
 * nothing about the product is hard-coded in components.
 */

const MONEY = `#graphql
  fragment AlaroMoney on MoneyV2 {
    amount
    currencyCode
  }
`;

export const ALARO_VARIANT_FRAGMENT = `#graphql
  fragment AlaroVariant on ProductVariant {
    id
    title
    availableForSale
    sku
    price {
      ...AlaroMoney
    }
    compareAtPrice {
      ...AlaroMoney
    }
    selectedOptions {
      name
      value
    }
    image {
      id
      url
      altText
      width
      height
    }
    product {
      handle
      title
    }
  }
  ${MONEY}
`;

export const ALARO_PRODUCT_FRAGMENT = `#graphql
  fragment AlaroProduct on Product {
    id
    handle
    title
    description
    vendor
    encodedVariantExistence
    encodedVariantAvailability
    featuredImage {
      id
      url
      altText
      width
      height
    }
    images(first: 12) {
      nodes {
        id
        url
        altText
        width
        height
      }
    }
    options {
      name
      optionValues {
        name
        firstSelectableVariant {
          ...AlaroVariant
        }
        swatch {
          color
          image {
            previewImage {
              url
            }
          }
        }
      }
    }
    selectedOrFirstAvailableVariant(
      selectedOptions: $selectedOptions
      ignoreUnknownOptions: true
      caseInsensitiveMatch: true
    ) {
      ...AlaroVariant
    }
    adjacentVariants(selectedOptions: $selectedOptions) {
      ...AlaroVariant
    }
    priceRange {
      minVariantPrice {
        ...AlaroMoney
      }
    }
    seo {
      title
      description
    }
    # Content metafields (see README-ALARO.md). JSON metafields keep the shape simple to edit in Admin.
    specs: metafield(namespace: "alaro", key: "specs") {
      value
    }
    inTheBox: metafield(namespace: "alaro", key: "in_the_box") {
      value
    }
    faq: metafield(namespace: "alaro", key: "faq") {
      references(first: 30) {
        nodes {
          ... on Metaobject {
            id
            fields {
              key
              value
            }
          }
        }
      }
    }
  }
  ${ALARO_VARIANT_FRAGMENT}
`;

export const ALARO_PRODUCT_QUERY = `#graphql
  query AlaroProductPage(
    $handle: String!
    $selectedOptions: [SelectedOptionInput!]!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...AlaroProduct
    }
  }
  ${ALARO_PRODUCT_FRAGMENT}
`;

/** Site-wide FAQ (homepage): metaobjects of type "faq" with fields "question" and "answer". */
export const ALARO_FAQ_QUERY = `#graphql
  query AlaroFaq($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    metaobjects(type: "faq", first: 30) {
      nodes {
        id
        fields {
          key
          value
        }
      }
    }
  }
`;

/** Coupon cards in the cart: metaobjects of type "coupon" with fields "code", "title", "description". */
export const ALARO_COUPONS_QUERY = `#graphql
  query AlaroCoupons($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    metaobjects(type: "coupon", first: 10) {
      nodes {
        id
        fields {
          key
          value
        }
      }
    }
  }
`;

/** "Frequently bought together" in the cart. */
export const ALARO_RECOMMENDATIONS_QUERY = `#graphql
  query AlaroRecommendations(
    $productId: ID!
    $intent: ProductRecommendationIntent
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    productRecommendations(productId: $productId, intent: $intent) {
      id
      handle
      title
      featuredImage {
        id
        url
        altText
        width
        height
      }
      selectedOrFirstAvailableVariant {
        ...AlaroVariant
      }
    }
  }
  ${ALARO_VARIANT_FRAGMENT}
`;
