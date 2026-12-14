import React from 'react'
import {Global} from '@emotion/react'
import {getAssetUrl} from '@salesforce/pwa-kit-react-sdk/ssr/universal/utils'

const font = (family: string, file: string) => `
@font-face {
    font-family: '${family}';
    font-style: normal;
    font-display: swap;
    font-weight: 100 900;
    src: url(${getAssetUrl(`static/fonts/${file}`)}) format('woff2-variations');
}`

const GlobalStyles = () => (
    <Global
        styles={`
${font('IBM Plex Sans Variable', 'ibm-plex-sans.woff2')}
${font('JetBrains Mono Variable', 'jetbrains-mono.woff2')}
@keyframes drift { to { transform: translate(40px, -30px) scale(1.15); } }
@keyframes shimmer { to { background-position: 150% center; } }
@keyframes fade-up { from { opacity: 0; transform: translateY(16px); } }
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
}`}
    />
)

export default GlobalStyles
