// Some demo catalogue hits have a variation attribute without `values`, which crashes Salesforce's
// helper (/search?q=shirt). Drop once @salesforce/retail-react-app guards it.
import {getDecoratedVariationAttributes as decorate} from '@salesforce/retail-react-app/app/utils/product-utils'

export * from '@salesforce/retail-react-app/app/utils/product-utils'

type Product = {variationAttributes?: {values?: unknown[]}[]}

export const getDecoratedVariationAttributes = (product?: Product, opts = {}) =>
    decorate(
        product && {
            ...product,
            variationAttributes: product.variationAttributes?.map((attribute) => ({
                ...attribute,
                values: attribute.values ?? []
            }))
        },
        opts
    )
