const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, png, pngSize, readOne, save } = require('../../common/guide-support');

const { AutoSizeMode, BarcodeGenerator, EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Control module size and bar height", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'SIZE-39');
    const parameters = generator.getParameters();
    parameters.setResolution(300);
    const barcode = parameters.getBarcode();
    barcode.getXDimension().setMillimeters(0.34);
    barcode.getBarHeight().setMillimeters(16);
    barcode.getPadding().getLeft().setMillimeters(4);
    barcode.getPadding().getRight().setMillimeters(4);
    readOne(save(generator, 'size', 'physical-size.png'), DecodeType.CODE_39, 'SIZE-39');
});

test("Fit the symbol into a fixed image", () => {
    const image = generate(EncodeTypes.CODE_39, 'SIZE-39', parameters => {
        parameters.setAutoSizeMode(AutoSizeMode.NEAREST);
        parameters.getImageWidth().setPixels(600);
        parameters.getImageHeight().setPixels(150);
    });
    assert.deepEqual(pngSize(image), { width: 600, height: 150 });
    readOne(image, DecodeType.CODE_39, 'SIZE-39');
});
