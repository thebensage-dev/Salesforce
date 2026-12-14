import React from 'react'
import {useParams} from 'react-router-dom'
import {FormattedNumber} from 'react-intl'
import {useOrder} from '@salesforce/commerce-sdk-react'
import {
    Box,
    Button,
    Divider,
    Flex,
    Heading,
    Stack,
    Text
} from '@salesforce/retail-react-app/app/components/shared/ui'
import Link from '@salesforce/retail-react-app/app/components/link'
import Seo from '@salesforce/retail-react-app/app/components/seo'
import {Card, Eyebrow} from '../../components/brand'

type Address = {fullName?: string; address1?: string; city?: string; postalCode?: string}

const Money = ({value, currency}: {value?: number; currency: string}) => (
    <FormattedNumber style="currency" currency={currency} value={value ?? 0} />
)

const Row = ({
    label,
    children,
    bold
}: {
    label: string
    children: React.ReactNode
    bold?: boolean
}) => (
    <Flex justify="space-between" fontWeight={bold ? 'semibold' : 'normal'}>
        <Text>{label}</Text>
        <Text>{children}</Text>
    </Flex>
)

const Confirmation = () => {
    const {orderNo} = useParams<{orderNo: string}>()
    const {data: order} = useOrder(
        {parameters: {orderNo}},
        {enabled: Boolean(orderNo) && typeof window !== 'undefined'}
    )
    if (!order?.orderNo) return null

    const currency = order.currency ?? 'USD'
    const items = order.productItems ?? []
    const address: Address | undefined = order.shipments?.[0]?.shippingAddress

    return (
        <Box layerStyle="page" maxWidth="container.md" marginX="auto" width="full">
            <Seo title="Order placed" />
            <Stack spacing={6} paddingY={8}>
                <Box textAlign="center">
                    <Eyebrow>Order {order.orderNo}</Eyebrow>
                    <Heading as="h1" fontSize={['2xl', '3xl']} marginTop={2}>
                        Thanks, your order is in.
                    </Heading>
                    <Text color="gray.600" marginTop={3}>
                        It went to Salesforce&apos;s shared demo instance, so nothing is charged,
                        shipped or emailed.
                    </Text>
                </Box>

                <Card padding={6}>
                    <Stack spacing={3}>
                        {items.map((item) => (
                            <Row
                                key={item.itemId}
                                label={`${item.productName ?? ''} × ${item.quantity ?? 1}`}
                            >
                                <Money value={item.price} currency={currency} />
                            </Row>
                        ))}
                        <Divider />
                        <Row label="Subtotal">
                            <Money value={order.productSubTotal} currency={currency} />
                        </Row>
                        <Row label="Shipping">
                            <Money value={order.shippingTotal} currency={currency} />
                        </Row>
                        <Row label="Tax">
                            <Money value={order.taxTotal} currency={currency} />
                        </Row>
                        <Row label="Total" bold>
                            <Money value={order.orderTotal} currency={currency} />
                        </Row>
                    </Stack>
                </Card>

                {address && (
                    <Card padding={6}>
                        <Eyebrow marginBottom={2}>Shipping to</Eyebrow>
                        <Text>{address.fullName}</Text>
                        <Text color="gray.600">
                            {[address.address1, address.city, address.postalCode]
                                .filter(Boolean)
                                .join(', ')}
                        </Text>
                    </Card>
                )}

                <Button as={Link} to="/" alignSelf="center">
                    Continue shopping
                </Button>
            </Stack>
        </Box>
    )
}

Confirmation.getTemplateName = () => 'confirmation'

export default Confirmation
