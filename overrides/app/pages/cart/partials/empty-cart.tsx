import React from 'react'
import {
    Box,
    Button,
    Heading,
    Stack,
    Text
} from '@salesforce/retail-react-app/app/components/shared/ui'
import Link from '@salesforce/retail-react-app/app/components/link'
import {BasketIcon} from '@salesforce/retail-react-app/app/components/icons'

const EmptyCart = () => (
    <Box data-testid="sf-cart-empty" flex="1" layerStyle="page">
        <Stack
            spacing={5}
            align="center"
            textAlign="center"
            maxWidth="md"
            marginX="auto"
            paddingY={20}
        >
            <BasketIcon boxSize={10} color="gray.600" />
            <Heading as="h1" fontSize="2xl">
                Your basket is empty
            </Heading>
            <Text color="gray.600">Pick something from the sample catalogue to try checkout.</Text>
            <Button as={Link} to="/category/newarrivals">
                Shop new arrivals
            </Button>
        </Stack>
    </Box>
)

export default EmptyCart
