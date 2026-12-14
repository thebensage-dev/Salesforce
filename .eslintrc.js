module.exports = {
    extends: [require.resolve('@salesforce/pwa-kit-dev/configs/eslint')],
    ignorePatterns: ['build', 'coverage', 'overrides/app/static'],
    overrides: [{files: ['*.config.js'], rules: {'@typescript-eslint/no-var-requires': 'off'}}]
}
