const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png } = require('../../common/guide-support');

const { BarCodeReader, DecodeType, QualitySettings } = asposebarcode.recognition;

test("Compare strict and permissive recognition", () => {
    const file = fixture('code39-damaged.png', 'special-parameters');
    const counts = [false, true].map(allowIncorrect => {
        const quality = QualitySettings.getHighQuality();
        quality.setAllowIncorrectBarcodes(allowIncorrect);
        const reader = new BarCodeReader(file, null, DecodeType.CODE_39);
        reader.setQualitySettings(quality);
        return reader.readBarCodes().length;
    });
    assert.ok(counts[1] >= counts[0]);
});
