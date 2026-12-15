const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { png, readOne, save } = require('../../common/guide-support');

const { BarcodeGenerator, EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Color bars, background, and human-readable text", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'COLOR-39');
    const parameters = generator.getParameters();
    parameters.setBackColor('#FAF5DF');
    const barcode = parameters.getBarcode();
    barcode.setBarColor('#172A4A');
    barcode.getCodeTextParameters().setColor('#39567C');
    readOne(save(generator, 'colors', 'color-scheme.png'), DecodeType.CODE_39, 'COLOR-39');
});
