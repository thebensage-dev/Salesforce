import React, {createContext, useContext} from 'react'
import {Box, Flex, Icon} from '@salesforce/retail-react-app/app/components/shared/ui'
import type {Theme} from '../../theme/mode'

export const ThemeContext = createContext<{theme: Theme; setTheme: (theme: Theme) => void}>({
    theme: 'system',
    setTheme: () => {}
})

const stroke = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round'
} as const

const Sun = () => (
    <Icon viewBox="0 0 24 24" boxSize={4} {...stroke}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </Icon>
)
const Monitor = () => (
    <Icon viewBox="0 0 24 24" boxSize={4} {...stroke}>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
    </Icon>
)
const Moon = () => (
    <Icon viewBox="0 0 24 24" boxSize={4} {...stroke}>
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
    </Icon>
)

const OPTIONS: {value: Theme; label: string; icon: () => JSX.Element}[] = [
    {value: 'light', label: 'Light theme', icon: Sun},
    {value: 'system', label: 'Match system theme', icon: Monitor},
    {value: 'dark', label: 'Dark theme', icon: Moon}
]

const ThemeToggle = () => {
    const {theme, setTheme} = useContext(ThemeContext)
    return (
        <Flex
            role="group"
            aria-label="Theme"
            height={9}
            align="center"
            gap={0.5}
            padding={1}
            borderRadius="lg"
            border="1px solid var(--border)"
            backgroundColor="gray.100"
        >
            {OPTIONS.map(({value, label, icon: Glyph}) => (
                <Box
                    as="button"
                    key={value}
                    type="button"
                    aria-label={label}
                    title={label}
                    aria-pressed={theme === value}
                    onClick={() => setTheme(value)}
                    display="inline-flex"
                    alignItems="center"
                    height="full"
                    paddingX={2}
                    borderRadius="md"
                    color="gray.600"
                    transition="color 0.15s, background-color 0.15s"
                    _hover={{color: 'gray.900'}}
                    _pressed={{backgroundColor: 'white', color: 'gray.900', boxShadow: 'sm'}}
                >
                    <Glyph />
                </Box>
            ))}
        </Flex>
    )
}

export default ThemeToggle
