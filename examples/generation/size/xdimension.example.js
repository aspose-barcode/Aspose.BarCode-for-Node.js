const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, pngSize, readOne } = require('../../common/guide-support');

const { EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Compare output at two module sizes", () => {
    const widths = [2, 4].map(size => {
        const image = generate(EncodeTypes.CODE_39, 'MODULE-39', parameters => {
            parameters.getBarcode().getXDimension().setPixels(size);
        });
        readOne(image, DecodeType.CODE_39, 'MODULE-39');
        return pngSize(image).width;
    });
    assert.ok(widths[1] > widths[0]);
});

test("Configure module size for QR", () => {
    const image = generate(EncodeTypes.QR, 'QR module size', parameters => {
        parameters.getBarcode().getXDimension().setPixels(5);
    });
    readOne(image, DecodeType.QR, 'QR module size');
});
