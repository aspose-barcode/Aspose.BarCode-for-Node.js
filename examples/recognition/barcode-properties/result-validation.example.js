const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { BarCodeConfidence, BarCodeReader, ChecksumValidation, DecodeType } = asposebarcode.recognition;

test("Validate recognized data and confidence", () => {
    const result = readOne(fixture('code39-checksum.png'), DecodeType.CODE_39, 'QUICK-START-39C', {
        configure: reader => reader.getBarcodeSettings().setChecksumValidation(ChecksumValidation.ON)
    });
    assert.ok(result.getConfidence() >= BarCodeConfidence.MODERATE);
    assert.match(result.getCodeText(), /^QUICK-START-39[A-Z]$/);

    const missingChecksum = new BarCodeReader(fixture('code39.png'), null, DecodeType.CODE_39);
    missingChecksum.getBarcodeSettings().setChecksumValidation(ChecksumValidation.ON);
    assert.deepEqual(missingChecksum.readBarCodes(), []);
});
