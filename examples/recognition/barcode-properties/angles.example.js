const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { DecodeType } = asposebarcode.recognition;

test("Read a rotated QR angle", () => {
    const result = readOne(fixture('rotated-qr.png'), DecodeType.QR, 'https://example.com/quick-start');
    const region = result.getRegion();
    const angle = region.getAngle();
    assert.ok(Number.isFinite(angle));
    assert.ok(Math.abs(angle) > 0);
    assert.equal(region.getPoints().length, 4);
});
