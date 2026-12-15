const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { png, readOne } = require('../../common/guide-support');

const { BarcodeGenerator, EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Set dimensions in pixels and millimeters", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'UNIT-39');
    const parameters = generator.getParameters();
    parameters.setResolution(300);
    const barcode = parameters.getBarcode();
    barcode.getXDimension().setPixels(4);
    barcode.getBarHeight().setMillimeters(12);
    barcode.getPadding().getLeft().setInches(0.15);
    assert.equal(barcode.getXDimension().getPixels(), 4);
    readOne(png(generator), DecodeType.CODE_39, 'UNIT-39');
});
