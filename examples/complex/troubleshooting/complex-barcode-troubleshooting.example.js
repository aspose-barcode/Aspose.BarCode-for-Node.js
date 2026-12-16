const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, readOne } = require('../../common/guide-support');

const { EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;
const { ComplexCodetextReader, SwissQRCodetext } = asposebarcode.complexBarcode;

test("Diagnose recognized text and validation separately", () => {
    const ordinary = generate(EncodeTypes.QR, 'https://example.com/');
    const result = readOne(ordinary, DecodeType.QR, 'https://example.com/');
    assert.equal(ComplexCodetextReader.tryDecodeSwissQR(result.getCodeText()), null);

    const missingFields = new SwissQRCodetext();
    assert.throws(() => missingFields.getConstructedCodetext());
});
