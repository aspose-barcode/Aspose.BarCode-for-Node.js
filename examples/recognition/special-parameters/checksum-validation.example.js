const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { BarCodeReader, ChecksumValidation, DecodeType } = asposebarcode.recognition;

test("Compare checksum modes", () => {
    const file = fixture('code39.png');
    for (const mode of [ChecksumValidation.DEFAULT, ChecksumValidation.OFF]) {
        readOne(file, DecodeType.CODE_39, 'QUICK-START-39', {
            configure: reader => reader.getBarcodeSettings().setChecksumValidation(mode)
        });
    }
    const required = new BarCodeReader(file, null, DecodeType.CODE_39);
    required.getBarcodeSettings().setChecksumValidation(ChecksumValidation.ON);
    assert.deepEqual(required.readBarCodes(), []);
    readOne(fixture('code39-checksum.png'), DecodeType.CODE_39, 'QUICK-START-39C', {
        configure: reader => reader.getBarcodeSettings().setChecksumValidation(ChecksumValidation.ON)
    });
});
