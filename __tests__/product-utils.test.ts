import * as productUtils from '../overrides/app/utils/product-utils'

const {getDecoratedVariationAttributes} = productUtils

describe('product-utils override', () => {
    test('copes with a variation attribute without values, as in the demo catalogue', () => {
        const [color, size] = getDecoratedVariationAttributes({
            productId: 'P1',
            imageGroups: [],
            variationAttributes: [
                {id: 'color', name: 'Color'},
                {id: 'size', name: 'Size', values: [{value: '8', name: '8'}]}
            ]
        } as never)
        expect(color.values).toEqual([])
        expect(size.values[0]).toMatchObject({value: '8', href: expect.stringContaining('size=8')})
    })

    test("keeps the rest of Salesforce's helpers", () => {
        expect(typeof (productUtils as Record<string, unknown>).getPriceData).toBe('function')
        expect(getDecoratedVariationAttributes(undefined)).toBeUndefined()
    })
})
