import React, {useEffect, useState} from 'react'
import {useLocation} from 'react-router-dom'
import {
    Box,
    Collapse,
    Flex,
    IconButton,
    Input,
    InputGroup,
    InputLeftElement,
    Stack,
    Text,
    useDisclosure
} from '@salesforce/retail-react-app/app/components/shared/ui'
import Link from '@salesforce/retail-react-app/app/components/link'
import {
    BasketIcon,
    BrandLogo,
    CloseIcon,
    HamburgerIcon,
    SearchIcon
} from '@salesforce/retail-react-app/app/components/icons'
import {useCurrentBasket} from '@salesforce/retail-react-app/app/hooks/use-current-basket'
import useNavigation from '@salesforce/retail-react-app/app/hooks/use-navigation'
import {DEFAULT_SITE_TITLE} from '../../constants'
import ThemeToggle from '../theme-toggle'

export const NAV = [
    {label: 'New arrivals', href: '/category/newarrivals'},
    {label: 'Womens', href: '/category/womens'},
    {label: 'Mens', href: '/category/mens'},
    {label: 'Electronics', href: '/category/electronics'}
]

const linkStyle = {
    color: 'gray.600',
    _hover: {color: 'gray.900', textDecoration: 'none'},
    sx: {'&[aria-current=page]': {color: 'gray.900'}}
}

const SearchForm = () => {
    const navigate = useNavigation()
    const [query, setQuery] = useState('')
    return (
        <Box
            as="form"
            role="search"
            action="/search"
            onSubmit={(event: React.FormEvent) => {
                event.preventDefault()
                if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
            }}
        >
            <InputGroup size="sm">
                <InputLeftElement pointerEvents="none">
                    <SearchIcon boxSize={4} color="gray.600" />
                </InputLeftElement>
                <Input
                    type="search"
                    name="q"
                    aria-label="Search products"
                    placeholder="Search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    borderRadius="lg"
                    borderColor="gray.300"
                    backgroundColor="white"
                    width={{base: 'full', md: 40}}
                />
            </InputGroup>
        </Box>
    )
}

const SiteHeader = () => {
    const {pathname} = useLocation()
    const {isOpen, onToggle, onClose} = useDisclosure()
    const {derivedData} = useCurrentBasket()
    const count: number = derivedData?.totalItems ?? 0
    const basketLabel = count ? `Basket (${count})` : 'Basket'

    useEffect(onClose, [pathname])

    const current = (href: string) => (pathname.startsWith(href) ? 'page' : undefined)

    return (
        <Box
            as="header"
            position="sticky"
            top={0}
            zIndex="sticky"
            borderBottom="1px solid var(--border)"
            backgroundColor="color-mix(in srgb, var(--surface) 80%, transparent)"
            backdropFilter="blur(12px)"
        >
            <Flex
                maxWidth="container.xxl"
                marginX="auto"
                height={16}
                paddingX={[4, 4, 6, 8]}
                align="center"
                justify="space-between"
                gap={6}
            >
                <Link
                    to="/"
                    display="flex"
                    alignItems="center"
                    gap={2.5}
                    borderRadius="md"
                    aria-label={`${String(DEFAULT_SITE_TITLE)}, home`}
                    _hover={{textDecoration: 'none'}}
                >
                    <BrandLogo width={7} height={7} />
                    <Text
                        as="span"
                        fontWeight="semibold"
                        letterSpacing="tight"
                        display={{base: 'none', sm: 'inline'}}
                    >
                        Salesforce Store
                    </Text>
                </Link>

                <Flex
                    as="nav"
                    aria-label="Main"
                    display={{base: 'none', lg: 'flex'}}
                    align="center"
                    gap={4}
                    fontSize="sm"
                    whiteSpace="nowrap"
                    fontWeight="medium"
                >
                    {NAV.map((item) => (
                        <Link
                            key={item.href}
                            to={item.href}
                            aria-current={current(item.href)}
                            {...linkStyle}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <SearchForm />
                    <Link
                        to="/cart"
                        display="flex"
                        alignItems="center"
                        gap={1.5}
                        aria-current={current('/cart')}
                        {...linkStyle}
                    >
                        <BasketIcon boxSize={4} aria-hidden />
                        {basketLabel}
                    </Link>
                    <ThemeToggle />
                </Flex>

                <Flex display={{base: 'flex', lg: 'none'}} align="center" gap={2}>
                    <Link
                        to="/cart"
                        display="flex"
                        alignItems="center"
                        gap={1.5}
                        fontSize="sm"
                        fontWeight="medium"
                        {...linkStyle}
                    >
                        <BasketIcon boxSize={5} aria-hidden />
                        <Text as="span" aria-hidden>
                            {count || null}
                        </Text>
                        <Text as="span" srOnly>
                            {basketLabel}
                        </Text>
                    </Link>
                    <IconButton
                        variant="ghost"
                        size="sm"
                        aria-label={isOpen ? 'Close menu' : 'Menu'}
                        aria-expanded={isOpen}
                        icon={isOpen ? <CloseIcon boxSize={4} /> : <HamburgerIcon boxSize={5} />}
                        onClick={onToggle}
                    />
                </Flex>
            </Flex>

            <Collapse in={isOpen} animateOpacity>
                <Stack
                    as="nav"
                    aria-label="Main"
                    display={{base: 'flex', lg: 'none'}}
                    spacing={1}
                    paddingX={[4, 4, 6, 8]}
                    paddingBottom={4}
                    fontWeight="medium"
                >
                    <Box paddingY={2}>
                        <SearchForm />
                    </Box>
                    <Flex paddingY={2} align="center" justify="space-between" color="gray.600">
                        Theme
                        <ThemeToggle />
                    </Flex>
                    {NAV.map((item) => (
                        <Link
                            key={item.href}
                            to={item.href}
                            paddingY={2}
                            aria-current={current(item.href)}
                            {...linkStyle}
                        >
                            {item.label}
                        </Link>
                    ))}
                </Stack>
            </Collapse>
        </Box>
    )
}

export default SiteHeader
