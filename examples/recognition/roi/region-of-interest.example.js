const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png } = require('../../common/guide-support');

const { BarCodeReader, DecodeType } = asposebarcode.recognition;

test("Scan a single region or multiple regions", () => {
    const left = { x: 0, y: 0, width: 940, height: 300 };
    const right = { x: 960, y: 0, width: 240, height: 300 };
    const file = fixture('mixed.png');
    const types = [DecodeType.CODE_39, DecodeType.QR];

    const rightReader = new BarCodeReader(file, right, types);
    const rightTypes = rightReader.readBarCodes().map(result => result.getCodeType());
    assert.deepEqual(rightTypes, [DecodeType.QR]);

    const zonesReader = new BarCodeReader(file, [left, right], types);
    const found = new Set(zonesReader.readBarCodes().map(result => result.getCodeType()));
    assert.deepEqual(found, new Set(types));
});
