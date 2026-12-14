const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { DecodeType } = asposebarcode.recognition;

test("Read text and bytes from a barcode", () => {
    const result = readOne(fixture('code39.png'), DecodeType.CODE_39, 'QUICK-START-39');
    const text = result.getCodeText();
    const bytes = Buffer.from(result.getCodeBytes());
    assert.equal(text, 'QUICK-START-39');
    assert.deepEqual(bytes, Buffer.from(text, 'ascii'));
});

test("Read a GS1 element string", () => {
    const expected = '(01)09506000134352(10)LOT123(21)SERIAL7';
    for (const [file, type] of [['gs1-128.png', DecodeType.GS_1_CODE_128], ['gs1-datamatrix.png', DecodeType.GS_1_DATA_MATRIX]]) {
        readOne(fixture(file), type, expected);
    }
});
