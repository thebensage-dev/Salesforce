// SharedUI's brand/palette.json (release v1.4.0) as CSS variables and the Chakra colours that use them.
type Colour = {light: string; dark: string}
export type Palette = {groups: Record<string, Record<string, Colour>>}
type Mode = keyof Colour

const toRgb = (hex: string) => {
    const match = /^#([0-9a-f]{6})$/i.exec(hex)
    if (!match) throw new Error(`Not a #rrggbb colour: ${hex}`)
    const n = parseInt(match[1], 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export const mix = (hex: string, other: string, amount: number) => {
    const b = toRgb(other)
    const channels = toRgb(hex).map((c, i) => Math.round(c + (b[i] - c) * amount))
    return `#${channels.map((c) => c.toString(16).padStart(2, '0')).join('')}`
}

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const

export const scale = (base: string, hover: string) => {
    const tints = [0.92, 0.82, 0.64, 0.46, 0.28, 0.12]
    return Object.fromEntries([
        ...tints.map((amount, i) => [STEPS[i], mix(base, '#ffffff', amount)]),
        [600, base],
        [700, hover],
        [800, mix(hover, '#000000', 0.25)],
        [900, mix(hover, '#000000', 0.45)]
    ]) as Record<(typeof STEPS)[number], string>
}

// Salesforce's components colour with gray.*, white and black: the grays follow the neutrals.
const grays = (n: Record<string, string>) => {
    const muted = n['foreground-muted']
    return [
        n.background,
        n['surface-muted'],
        n.border,
        n['border-strong'],
        mix(n['border-strong'], muted, 0.5),
        mix(n['border-strong'], muted, 0.8),
        muted,
        mix(muted, n.foreground, 0.4),
        mix(muted, n.foreground, 0.7),
        n.foreground
    ]
}

const variables = (palette: Palette, mode: Mode) => {
    const vars: Record<string, string> = {}
    for (const group of ['Neutrals', 'Brand', 'Status']) {
        for (const [name, colour] of Object.entries(palette.groups[group] ?? {})) {
            vars[`--${name}`] = colour[mode]
        }
    }
    const neutrals = Object.fromEntries(
        Object.entries(palette.groups.Neutrals).map(([name, colour]) => [name, colour[mode]])
    )
    grays(neutrals).forEach((value, i) => (vars[`--gray-${STEPS[i]}`] = value))
    return vars
}

export const cssVariables = (palette: Palette) => ({
    light: variables(palette, 'light'),
    dark: variables(palette, 'dark')
})

export const brandColors = (palette: Palette) => {
    const primary = palette.groups.Brand?.primary
    const hover = palette.groups.Brand?.['primary-hover']
    if (!primary || !hover) throw new Error('palette.json has no Brand.primary or primary-hover')
    const names = Object.keys(variables(palette, 'light')).filter(
        (key) => !key.startsWith('--gray-')
    )
    return {
        white: 'var(--surface)',
        black: 'var(--foreground)',
        gray: Object.fromEntries(STEPS.map((step) => [step, `var(--gray-${step})`])),
        blue: scale(primary.light, hover.light),
        brand: Object.fromEntries(names.map((key) => [key.slice(2), `var(${key})`]))
    }
}
