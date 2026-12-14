const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png } = require('../../common/guide-support');

const { BarCodeReader, DecodeType, QualitySettings } = asposebarcode.recognition;

test("Compare recognition presets on two inputs", () => {
    const presets = [
        ['HighPerformance', QualitySettings.getHighPerformance()],
        ['HighQuality', QualitySettings.getHighQuality()],
        ['MaxQuality', QualitySettings.getMaxQuality()]
    ];
    const comparisons = presets.flatMap(([preset, settings]) =>
        ['code39.png', 'low-contrast-code39.png'].map(file => {
            const reader = new BarCodeReader(fixture(file), null, DecodeType.CODE_39);
            reader.setQualitySettings(settings);
            const started = performance.now();
            const results = reader.readBarCodes();
            return { preset, file, results, elapsedMs: performance.now() - started };
        })
    );
    assert.equal(comparisons[0].results[0].getCodeText(), 'QUICK-START-39');
    assert.equal(comparisons.at(-1).results[0].getCodeText(), 'QUICK-START-39');
});
