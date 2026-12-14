const base = require('@salesforce/pwa-kit-dev/configs/jest/jest.config.js')

module.exports = {
    ...base,
    collectCoverage: false,
    roots: ['<rootDir>/__tests__'],
    // The Retail React App ships untranspiled source.
    transformIgnorePatterns: ['/node_modules/(?!@salesforce/retail-react-app/.*)'],
    moduleNameMapper: {
        ...base.moduleNameMapper,
        '^is-what$': '<rootDir>/node_modules/is-what/dist/cjs/index.cjs',
        '^copy-anything$': '<rootDir>/node_modules/copy-anything/dist/cjs/index.cjs'
    }
}
