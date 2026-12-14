import {extendTheme} from '@salesforce/retail-react-app/app/components/shared/ui'
import {overrides} from '@salesforce/retail-react-app/app/theme'
import palette from './palette.json'
import {brandColors, cssVariables} from './brand'

const {light, dark} = cssVariables(palette)
const sans = '"IBM Plex Sans Variable", ui-sans-serif, system-ui, sans-serif'
const mono = '"JetBrains Mono Variable", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
const gutter = [4, 4, 6, 8]

export default extendTheme(overrides, {
    colors: brandColors(palette),
    fonts: {heading: sans, body: sans, mono},
    // One column for header, pages and footer, as Portfolio's and the Shop's (max-w-5xl).
    sizes: {container: {xl: '64rem', xxl: '64rem', xxxl: '64rem'}},
    styles: {
        global: {
            // The picker's .light/.dark class on <html> overrides the system setting.
            ':root': {...light, colorScheme: 'light'},
            '@media (prefers-color-scheme: dark)': {
                ':root:not(.light)': {...dark, colorScheme: 'dark'}
            },
            ':root.dark': {...dark, colorScheme: 'dark'},
            // Salesforce's header menus are 100vw wide, scrollbar included.
            html: {overflowX: 'clip'},
            'html, body': {backgroundColor: 'var(--background)', color: 'var(--foreground)'},
            '::selection': {backgroundColor: 'var(--primary-soft)'}
        }
    },
    layerStyles: {
        page: {px: gutter, paddingTop: [4, 4, 6, 8], paddingBottom: 24}
    },
    components: {
        App: {baseStyle: {container: {backgroundColor: 'transparent'}}},
        Button: {
            baseStyle: {borderRadius: 'lg', fontWeight: 'semibold'},
            variants: {
                solid: ({colorScheme}: {colorScheme: string}) =>
                    colorScheme === 'blue'
                        ? {
                              backgroundColor: 'blue.600',
                              color: 'var(--on-primary)',
                              boxShadow: 'sm',
                              _hover: {bg: 'blue.700', _disabled: {bg: 'blue.300'}},
                              _active: {bg: 'blue.800'},
                              _disabled: {bg: 'blue.300'}
                          }
                        : {},
                outline: ({colorScheme}: {colorScheme: string}) => ({
                    color: colorScheme === 'black' ? 'gray.900' : 'brand.primary-ink',
                    backgroundColor: 'white',
                    borderColor: 'gray.300',
                    boxShadow: 'sm',
                    _hover: {bg: 'gray.100'}
                })
            }
        },
        Badge: {baseStyle: {color: 'var(--on-primary)'}}
    }
})
