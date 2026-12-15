const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, png, readOne } = require('../../common/guide-support');

const { BarcodeGenerator, EnableChecksum, EncodeTypes } = asposebarcode.generation;
const { ChecksumValidation, DecodeType } = asposebarcode.recognition;

test("Generate an optional Code 39 checksum", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'QUICK-START-39');
    generator.getParameters().getBarcode().setChecksumEnabled(EnableChecksum.YES);
    const result = readOne(png(generator), DecodeType.CODE_39, 'QUICK-START-39C', {
        configure: reader => reader.getBarcodeSettings().setChecksumValidation(ChecksumValidation.ON)
    });
    assert.equal(result.getCodeType(), DecodeType.CODE_39);
});

test("Generate EAN-13 with its mandatory check digit", () => {
    const image = generate(EncodeTypes.EAN_13, '5901234123457');
    readOne(image, DecodeType.EAN_13, '5901234123457');
});
