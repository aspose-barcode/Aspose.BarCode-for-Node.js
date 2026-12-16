const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, readOne } = require('../../common/guide-support');

const { EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;
const { ComplexCodetextReader } = asposebarcode.complexBarcode;

test("Recognize an ordinary QR and try the Swiss QR parser", () => {
    const source = generate(EncodeTypes.QR, 'https://example.com/');
    const result = readOne(source, DecodeType.QR, 'https://example.com/');
    assert.equal(result.getCodeType(), DecodeType.QR);
    const decoded = ComplexCodetextReader.tryDecodeSwissQR(result.getCodeText());
    assert.equal(decoded, null);
});
