// SharedUI's brand pieces in Chakra: the same shapes, colours and type as Portfolio and the Shop.
import React from 'react'
import {
    Box,
    Heading,
    Text,
    type BoxProps
} from '@salesforce/retail-react-app/app/components/shared/ui'

export type Tone = 'primary' | 'secondary' | 'accent'

export const BrandRule = (props: BoxProps) => (
    <Box
        aria-hidden
        display="block"
        height={1.5}
        width={14}
        borderRadius="full"
        background="linear-gradient(to right, var(--secondary) 0 40%, transparent 40% 46%, var(--accent) 46% 72%, transparent 72% 78%, var(--primary) 78%)"
        {...props}
    />
)

export const Eyebrow = ({tone, ...props}: BoxProps & {tone?: Tone}) => (
    <Text
        fontFamily="mono"
        fontSize="xs"
        fontWeight="medium"
        letterSpacing="wide"
        textTransform="uppercase"
        color={tone ? `brand.${tone}-ink` : 'gray.600'}
        {...props}
    />
)

export const SectionHeading = ({
    id,
    eyebrow,
    tone = 'secondary',
    title,
    intro,
    action
}: {
    id: string
    eyebrow: string
    tone?: Tone
    title: string
    intro?: string
    action?: React.ReactNode
}) => (
    <Box
        display="flex"
        flexWrap="wrap"
        alignItems="flex-end"
        justifyContent="space-between"
        gap={4}
        marginBottom={8}
    >
        <Box>
            <Eyebrow tone={tone} marginBottom={2}>
                {eyebrow}
            </Eyebrow>
            <Heading as="h2" id={id} fontSize={['2xl', '3xl']} letterSpacing="tight">
                {title}
            </Heading>
            {intro && (
                <Text marginTop={3} maxWidth="2xl" lineHeight="tall" color="gray.600">
                    {intro}
                </Text>
            )}
        </Box>
        {action}
    </Box>
)

export const Card = (props: BoxProps & {to?: string}) => (
    <Box
        borderRadius="2xl"
        borderWidth="1px"
        borderColor="gray.200"
        backgroundColor="white"
        boxShadow="sm"
        {...props}
    />
)

const BLOBS = [
    {colour: '--secondary', top: '-6rem', left: '-4rem', size: '20rem', delay: '0s'},
    {colour: '--accent', top: '2.5rem', right: '-5rem', size: '18rem', delay: '-6s'},
    {colour: '--primary', bottom: '-8rem', left: '33%', size: '24rem', delay: '-11s'}
]

// The brand's three colours drifting behind a hero, over a dot grid.
export const HeroBackdrop = () => (
    <Box aria-hidden position="absolute" inset={0} zIndex={-1} pointerEvents="none">
        <Box
            position="absolute"
            inset={0}
            backgroundImage="radial-gradient(var(--border-strong) 1px, transparent 1px)"
            backgroundSize="22px 22px"
            sx={{maskImage: 'linear-gradient(to bottom, black 40%, transparent)'}}
        />
        {BLOBS.map(({colour, size, delay, ...position}) => (
            <Box
                key={colour}
                position="absolute"
                width={size}
                height={size}
                borderRadius="full"
                opacity={0.4}
                filter="blur(64px)"
                background={`light-dark(color-mix(in oklab, var(${colour}) 35%, transparent), var(${colour}))`}
                animation={`drift 16s ease-in-out ${delay} infinite alternate`}
                {...position}
            />
        ))}
    </Box>
)
