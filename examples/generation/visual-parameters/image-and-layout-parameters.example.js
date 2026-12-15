const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { png, pngSize, readOne, save } = require('../../common/guide-support');

const { AutoSizeMode, BarcodeGenerator, EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Set image bounds and padding", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'LAYOUT-39');
    const parameters = generator.getParameters();
    parameters.setResolution(300);
    parameters.setAutoSizeMode(AutoSizeMode.NEAREST);
    parameters.getImageWidth().setPixels(600);
    parameters.getImageHeight().setPixels(180);
    const padding = parameters.getBarcode().getPadding();
    padding.getLeft().setPixels(20);
    padding.getRight().setPixels(20);
    const file = save(generator, 'layout', 'fixed-size.png');
    assert.deepEqual(pngSize(file), { width: 600, height: 180 });
    readOne(file, DecodeType.CODE_39, 'LAYOUT-39');
});
