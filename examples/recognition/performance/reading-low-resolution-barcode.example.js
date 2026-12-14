const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, pngSize } = require('../../common/guide-support');

const { BarCodeReader, DecodeType, QualitySettings } = asposebarcode.recognition;

test("Compare clean and downscaled barcode images", () => {
    const expectedWidths = [600, 150, 80, 40];
    const results = expectedWidths.map(width => {
        const file = fixture('code128-' + width + 'px.png', 'performance');
        const reader = new BarCodeReader(file, null, DecodeType.CODE_128);
        const settings = width === 600 ? QualitySettings.getNormalQuality() : QualitySettings.getMaxQuality();
        reader.setQualitySettings(settings);
        assert.equal(pngSize(file).width, width);
        return { width, found: reader.readBarCodes().length };
    });
    assert.equal(results[0].found, 1);
});
