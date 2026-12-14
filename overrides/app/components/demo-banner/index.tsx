import React from 'react'
import {Box, Text} from '@salesforce/retail-react-app/app/components/shared/ui'

const DemoBanner = () => (
    <Box
        as="aside"
        aria-label="Demo store"
        backgroundColor="brand.accent-soft"
        color="brand.accent-ink"
        borderBottom="1px solid var(--border)"
        paddingX={4}
        paddingY={2}
        textAlign="center"
        fontSize="sm"
    >
        <Text>
            <Text as="strong" fontWeight="semibold">
                Demo store:
            </Text>{' '}
            Salesforce&apos;s sample catalogue, so nothing is charged or shipped. Check out with the
            test card 4111&nbsp;1111&nbsp;1111&nbsp;1111.
        </Text>
    </Box>
)

export default DemoBanner
