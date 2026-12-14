const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { BarCodeReader, DecodeType } = asposebarcode.recognition;

test("Compare FNC1 output when reading GS1-128 as Code 128", () => {
    const file = fixture('gs1-128.png');
    const payloads = [false, true].map(strip => {
        const reader = new BarCodeReader(file, null, DecodeType.CODE_128);
        reader.getBarcodeSettings().setStripFNC(strip);
        const results = reader.readBarCodes();
        assert.equal(results.length, 1);
        assert.equal(results[0].getCodeType(), DecodeType.CODE_128);
        return results[0].getCodeText();
    });
    assert.ok(payloads[0].startsWith('<FNC1>01'));
    assert.ok(payloads[1].startsWith('01'));

    const gs1 = readOne(file, DecodeType.GS_1_CODE_128, '(01)09506000134352(10)LOT123(21)SERIAL7');
    assert.ok(gs1.getCodeText().startsWith('(01)09506000134352'));
});
