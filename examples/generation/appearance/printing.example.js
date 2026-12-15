const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { png, readOne, save } = require('../../common/guide-support');

const { BarcodeGenerator, EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Set physical dimensions for printing", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'PRINT-39');
    const parameters = generator.getParameters();
    parameters.setResolution(300);
    parameters.setUseAntiAlias(false);
    const barcode = parameters.getBarcode();
    barcode.getXDimension().setMillimeters(0.34);
    barcode.getBarHeight().setMillimeters(15);
    barcode.setWideNarrowRatio(2.5);
    readOne(save(generator, 'printing', 'code39-300dpi.png'), DecodeType.CODE_39, 'PRINT-39');
});
