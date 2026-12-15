const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { licensed, png, readOne } = require('../../common/guide-support');

const { BarcodeGenerator, EncodeTypes, QREncodeMode } = asposebarcode.generation;
const { BarCodeReader, DecodeType } = asposebarcode.recognition;

test("Set the symbology and payload", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'INITIAL');
    generator.setCodeText('ITEM-39');
    readOne(png(generator), DecodeType.CODE_39, 'ITEM-39');
});

test("Encode binary data", () => {
    const bytes = Buffer.from([0x00, 0x41, 0xe9, 0xff]);
    const generator = new BarcodeGenerator(EncodeTypes.QR, '');
    generator.getParameters().getBarcode().getQR().setEncodeMode(QREncodeMode.BINARY);
    generator.setCodeText(bytes);
    const reader = new BarCodeReader(png(generator), null, DecodeType.QR);
    const results = reader.readBarCodes();
    assert.equal(results.length, 1);
    assert.equal(results[0].getCodeType(), DecodeType.QR);
    const result = results[0];
    if (licensed) {
        assert.deepEqual(Buffer.from(result.getCodeBytes()), bytes);
    }
});
