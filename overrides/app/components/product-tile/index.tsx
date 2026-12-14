import React from 'react'
import ProductTile from '@salesforce/retail-react-app/app/components/product-tile'

export * from '@salesforce/retail-react-app/app/components/product-tile'

// The store has no shopper accounts, so no wishlist.
const GuestProductTile = (props: Record<string, unknown>) => (
    <ProductTile {...props} enableFavourite={false} />
)

export default GuestProductTile
