const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { png, readOne, save } = require('../../common/guide-support');

const { BarcodeGenerator, EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Rotate a barcode at generation time", () => {
    for (const angle of [90, 180, -90, 30]) {
        const generator = new BarcodeGenerator(EncodeTypes.QR, 'Rotated barcode');
        generator.getParameters().setRotationAngle(angle);
        generator.getParameters().getBarcode().getXDimension().setPixels(5);
        const file = save(generator, 'rotation', 'qr-' + angle + '.png');
        readOne(file, DecodeType.QR, 'Rotated barcode');
    }
});
