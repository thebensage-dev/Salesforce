import React from 'react'
import {
    Box,
    Button,
    Heading,
    SimpleGrid,
    Stack,
    Text,
    type BoxProps
} from '@salesforce/retail-react-app/app/components/shared/ui'
import Link from '@salesforce/retail-react-app/app/components/link'
import Seo from '@salesforce/retail-react-app/app/components/seo'
import ProductScroller from '@salesforce/retail-react-app/app/components/product-scroller'
import {MAX_CACHE_AGE, STALE_WHILE_REVALIDATE} from '@salesforce/retail-react-app/app/constants'
import {useServerContext} from '@salesforce/pwa-kit-react-sdk/ssr/universal/hooks'
import {useProductSearch} from '@salesforce/commerce-sdk-react'
import {
    BrandRule,
    Card,
    Eyebrow,
    HeroBackdrop,
    SectionHeading,
    type Tone
} from '../../components/brand'

const DEPARTMENTS: {id: string; name: string; blurb: string; tone: Tone}[] = [
    {id: 'womens', name: 'Womens', blurb: 'Dresses, tops, shoes and jewellery.', tone: 'secondary'},
    {id: 'mens', name: 'Mens', blurb: 'Suits, shirts, trousers and accessories.', tone: 'accent'},
    {
        id: 'electronics',
        name: 'Electronics',
        blurb: 'TVs, cameras, audio and games.',
        tone: 'primary'
    }
]

const useCategoryProducts = (categoryId: string) =>
    useProductSearch({
        parameters: {
            allImages: true,
            allVariationProperties: true,
            expand: ['promotions', 'variations', 'prices', 'images', 'custom_properties'],
            limit: 10,
            perPricebook: true,
            refine: [`cgid=${categoryId}`, 'htype=master']
        }
    })

const SECTION: BoxProps = {as: 'section', paddingY: [12, 16]}

const ProductsSection = ({
    id,
    eyebrow,
    title,
    categoryId
}: {
    id: string
    eyebrow: string
    title: string
    categoryId: string
}) => {
    const {data, isLoading} = useCategoryProducts(categoryId)
    return (
        <Box {...SECTION} aria-labelledby={id}>
            <SectionHeading
                id={id}
                eyebrow={eyebrow}
                title={title}
                action={
                    <Link
                        to={`/category/${categoryId}`}
                        color="brand.primary-ink"
                        fontWeight="medium"
                    >
                        See all →
                    </Link>
                }
            />
            <ProductScroller products={data?.hits} isLoading={isLoading} />
        </Box>
    )
}

const Home = () => {
    const {res} = useServerContext()
    res?.set(
        'Cache-Control',
        `s-maxage=${String(MAX_CACHE_AGE)}, stale-while-revalidate=${String(
            STALE_WHILE_REVALIDATE
        )}`
    )

    return (
        <Box data-testid="home-page">
            <Seo
                title="Home"
                description="A demo of a headless Salesforce Commerce Cloud storefront, part of TheBensage's portfolio."
            />

            <Box as="section" position="relative" isolation="isolate" overflow="hidden">
                <HeroBackdrop />
                <Box
                    maxWidth="3xl"
                    marginX="auto"
                    paddingX={[4, 4, 6]}
                    paddingTop={[20, 28]}
                    paddingBottom={[24, 32]}
                    textAlign="center"
                >
                    <BrandRule marginX="auto" />
                    <Eyebrow marginTop={5}>Sample store · Salesforce</Eyebrow>
                    <Heading
                        as="h1"
                        marginTop={5}
                        fontSize={['4xl', '6xl']}
                        letterSpacing="tight"
                        lineHeight="shorter"
                        sx={{textWrap: 'balance'}}
                    >
                        Clothes and gadgets,{' '}
                        <Box
                            as="span"
                            backgroundImage="linear-gradient(to right, var(--secondary-ink), var(--accent-ink), var(--primary-ink), var(--secondary-ink))"
                            backgroundSize="300% auto"
                            backgroundClip="text"
                            color="transparent"
                            animation="shimmer 6s linear infinite"
                        >
                            checked out on Salesforce.
                        </Box>
                    </Heading>
                    <Text
                        marginTop={6}
                        marginX="auto"
                        maxWidth="xl"
                        fontSize="lg"
                        lineHeight="tall"
                        color="gray.600"
                    >
                        Salesforce&apos;s sample catalogue of clothing and electronics. Browse, fill
                        a basket and check out with a test card. Products, baskets and orders live
                        in Salesforce Commerce Cloud; this site is the shop window.
                    </Text>
                    <Stack
                        direction={['column', 'row']}
                        spacing={3}
                        justify="center"
                        marginTop={10}
                    >
                        <Button as={Link} to="/category/newarrivals" size="lg">
                            Shop new arrivals
                        </Button>
                        <Button
                            as={Link}
                            to="/category/electronics"
                            size="lg"
                            variant="outline"
                            colorScheme="black"
                        >
                            Browse electronics
                        </Button>
                    </Stack>
                </Box>
            </Box>

            <Box layerStyle="page" paddingTop={0}>
                <Box {...SECTION} aria-labelledby="departments">
                    <SectionHeading
                        id="departments"
                        eyebrow="Departments"
                        title="Start with a department"
                        intro="Salesforce's reference catalogue: a few hundred products with colours, sizes, prices and stock."
                    />
                    <SimpleGrid columns={{base: 1, md: 3}} spacing={4}>
                        {DEPARTMENTS.map(({id, name, blurb, tone}) => (
                            <Card
                                key={id}
                                as={Link}
                                to={`/category/${id}`}
                                padding={6}
                                borderTop={`3px solid var(--${tone})`}
                                transition="transform 0.15s, box-shadow 0.15s"
                                _hover={{
                                    textDecoration: 'none',
                                    transform: 'translateY(-2px)',
                                    boxShadow: 'md'
                                }}
                            >
                                <Eyebrow tone={tone}>Department</Eyebrow>
                                <Text
                                    marginTop={2}
                                    fontSize="xl"
                                    fontWeight="semibold"
                                    letterSpacing="tight"
                                >
                                    {name}
                                </Text>
                                <Text marginTop={1} fontSize="sm" color="gray.600">
                                    {blurb}
                                </Text>
                                <Text
                                    marginTop={4}
                                    fontSize="sm"
                                    fontWeight="medium"
                                    color="brand.primary-ink"
                                >
                                    Shop {name.toLowerCase()} →
                                </Text>
                            </Card>
                        ))}
                    </SimpleGrid>
                </Box>

                <ProductsSection
                    id="new-arrivals"
                    eyebrow="Just in"
                    title="New arrivals"
                    categoryId="newarrivals"
                />
                <ProductsSection
                    id="electronics"
                    eyebrow="Gadgets"
                    title="Electronics"
                    categoryId="electronics"
                />
            </Box>
        </Box>
    )
}

Home.getTemplateName = () => 'home'

export default Home
