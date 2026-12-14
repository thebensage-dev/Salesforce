type CommerceParameters = {shortCode: string; organizationId: string}

// True when the Commerce API's public key endpoint answers within five seconds.
export async function commerceHealth(
    {shortCode, organizationId}: CommerceParameters,
    fetchImpl: typeof fetch = fetch
) {
    const url = `https://${shortCode}.api.commercecloud.salesforce.com/shopper/auth/v1/organizations/${organizationId}/oauth2/jwks`
    try {
        const response = await fetchImpl(url, {signal: AbortSignal.timeout(5000)})
        return response.ok
    } catch {
        return false
    }
}
