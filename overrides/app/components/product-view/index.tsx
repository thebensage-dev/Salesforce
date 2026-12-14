import React, {forwardRef} from 'react'
import ProductView from '@salesforce/retail-react-app/app/components/product-view'

export * from '@salesforce/retail-react-app/app/components/product-view'

// The store has no shopper accounts, so no wishlist.
const GuestProductView = forwardRef<unknown, Record<string, unknown>>(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    ({addToWishlist, updateWishlist, ...props}, ref) => <ProductView {...props} ref={ref} />
)
GuestProductView.displayName = 'ProductView'

export default GuestProductView
