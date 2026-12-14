const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { DecodeType } = asposebarcode.recognition;

test("Read rectangle and corner coordinates", () => {
    const result = readOne(fixture('qr.png'), DecodeType.QR, 'https://example.com/quick-start');
    const region = result.getRegion();
    const rectangle = region.getRectangle();
    const quadrangle = region.getQuadrangle();
    const points = region.getPoints();

    assert.ok(rectangle.width > 0 && rectangle.height > 0);
    assert.ok(quadrangle);
    assert.equal(points.length, 4);
    assert.ok(points.every(point => Number.isFinite(point.x) && Number.isFinite(point.y)));
});
