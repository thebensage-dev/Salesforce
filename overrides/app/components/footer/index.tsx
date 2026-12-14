import React from 'react'
import {
    Box,
    Flex,
    Link,
    SimpleGrid,
    Stack,
    Text
} from '@salesforce/retail-react-app/app/components/shared/ui'
import RouteLink from '@salesforce/retail-react-app/app/components/link'
import {BrandLogo} from '@salesforce/retail-react-app/app/components/icons'
import {getConfig} from '@salesforce/pwa-kit-runtime/utils/ssr-config'
import CookieNotice from '../cookie-notice'
import {Eyebrow} from '../brand'

const SOURCE_CODE = 'https://github.com/thebensage-dev/Salesforce'

type FooterLink = {label: string; href: string; external?: boolean; internal?: boolean}

// The Shop lives on the main site's shopify. subdomain.
export const siblingSite = (mainSiteUrl: string, subdomain: string) => {
    const url = new URL(mainSiteUrl)
    url.hostname = `${subdomain}.${url.hostname}`
    return url.origin
}

const linkProps = ({href, internal, external}: FooterLink) =>
    internal
        ? {as: RouteLink, to: href}
        : {href, ...(external && {target: '_blank', rel: 'noopener noreferrer'})}

const FooterLinks = ({links}: {links: FooterLink[]}) => (
    <Stack as="ul" listStyleType="none" spacing={2} fontSize="sm">
        {links.map((link) => (
            <li key={link.href}>
                <Link color="gray.600" _hover={{color: 'gray.900'}} {...linkProps(link)}>
                    {link.label}
                    {link.external && (
                        <Text as="span" srOnly>
                            {' '}
                            (opens in a new tab)
                        </Text>
                    )}
                </Link>
            </li>
        ))}
    </Stack>
)

const Footer = () => {
    const main = getConfig().app.mainSiteUrl
    const store: FooterLink[] = [
        {label: 'Overview', href: '/', internal: true},
        {label: 'New arrivals', href: '/category/newarrivals', internal: true},
        {label: 'Electronics', href: '/category/electronics', internal: true},
        {label: 'Basket', href: '/cart', internal: true}
    ]
    const more: FooterLink[] = [
        ...(main
            ? [
                  {label: 'Portfolio', href: `${main}/`},
                  {label: 'Shopify store', href: `${siblingSite(main, 'shopify')}/`}
              ]
            : []),
        {label: 'Source code', href: SOURCE_CODE, external: true}
    ]
    const legal: FooterLink[] = main
        ? [
              {label: 'Privacy', href: `${main}/privacy`},
              {label: 'Cookies', href: `${main}/privacy#cookies`},
              {label: 'Terms', href: `${main}/terms`}
          ]
        : []

    return (
        <Box
            as="footer"
            borderTop="1px solid var(--border)"
            backgroundColor="color-mix(in srgb, var(--surface) 60%, transparent)"
        >
            <Box maxWidth="container.xxl" marginX="auto" paddingX={[4, 4, 6, 8]} paddingY={12}>
                <SimpleGrid columns={{base: 1, lg: 2}} spacing={{base: 10, lg: 16}}>
                    <Box maxWidth="sm">
                        <Link
                            as={RouteLink}
                            to="/"
                            display="inline-flex"
                            alignItems="center"
                            gap={2.5}
                        >
                            <BrandLogo width={7} height={7} />
                            <Text as="span" fontWeight="semibold" letterSpacing="tight">
                                TheBensage Salesforce Store
                            </Text>
                        </Link>
                        <Text marginTop={3} fontSize="sm" lineHeight="tall" color="gray.600">
                            A demo of a headless Salesforce Commerce Cloud storefront, part of
                            TheBensage&apos;s portfolio.
                        </Text>
                    </Box>
                    <SimpleGrid as="nav" aria-label="Footer" columns={2} spacing={8}>
                        <Box>
                            <Eyebrow marginBottom={3}>Store</Eyebrow>
                            <FooterLinks links={store} />
                        </Box>
                        <Box>
                            <Eyebrow marginBottom={3}>More from TheBensage</Eyebrow>
                            <FooterLinks links={more} />
                        </Box>
                    </SimpleGrid>
                </SimpleGrid>
                <Flex
                    marginTop={10}
                    paddingTop={6}
                    borderTop="1px solid var(--border)"
                    direction={{base: 'column', sm: 'row'}}
                    justify="space-between"
                    gap={4}
                    fontSize="sm"
                    color="gray.600"
                >
                    <Text>© {new Date().getFullYear()} TheBensage. All rights reserved.</Text>
                    <Flex as="ul" listStyleType="none" gap={5}>
                        {legal.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href} _hover={{color: 'gray.900'}}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </Flex>
                </Flex>
            </Box>
            <CookieNotice detailsUrl={main ? `${main}/privacy#cookies` : undefined} />
        </Box>
    )
}

export default Footer
