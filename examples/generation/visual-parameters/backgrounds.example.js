const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { png, readOne, save } = require('../../common/guide-support');

const { BarcodeGenerator, EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Set a solid background and padding", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'BACKGROUND');
    const parameters = generator.getParameters();
    parameters.setBackColor('#FFF5D6');
    const padding = parameters.getBarcode().getPadding();
    padding.getLeft().setPixels(20);
    padding.getRight().setPixels(20);
    readOne(save(generator, 'backgrounds', 'warm-background.png'), DecodeType.CODE_39, 'BACKGROUND');
});
