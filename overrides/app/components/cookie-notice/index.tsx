import React, {useEffect, useState} from 'react'
import {
    Button,
    Heading,
    Link,
    Stack,
    Text
} from '@salesforce/retail-react-app/app/components/shared/ui'
import {Card} from '../brand'

const KEY = 'cookie-notice'

const CookieNotice = ({detailsUrl}: {detailsUrl?: string}) => {
    const [open, setOpen] = useState(false)
    useEffect(() => setOpen(window.localStorage.getItem(KEY) !== 'seen'), [])
    if (!open) return null

    const dismiss = () => {
        window.localStorage.setItem(KEY, 'seen')
        setOpen(false)
    }

    return (
        <Card
            as="section"
            aria-labelledby="cookie-notice-title"
            position="fixed"
            bottom={4}
            left={4}
            zIndex="toast"
            maxWidth="20rem"
            padding={4}
            boxShadow="xl"
        >
            <Heading as="h2" id="cookie-notice-title" fontSize="sm">
                Cookies
            </Heading>
            <Text marginTop={1} fontSize="sm" color="gray.600">
                This store uses only essential cookies: they keep your guest session and your
                basket, and remember the theme you pick. Nothing tracks you.
            </Text>
            <Stack direction="row" spacing={4} align="center" marginTop={3}>
                <Button size="sm" onClick={dismiss}>
                    Got it
                </Button>
                {detailsUrl && (
                    <Link href={detailsUrl} fontSize="sm" color="brand.primary-ink">
                        Cookie details
                    </Link>
                )}
            </Stack>
        </Card>
    )
}

export default CookieNotice
