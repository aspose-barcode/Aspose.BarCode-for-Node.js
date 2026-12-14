const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { BarCodeReader, DecodeType, QualitySettings } = asposebarcode.recognition;

test("Scan for a known set of types", () => {
    const types = [DecodeType.CODE_39, DecodeType.QR];
    const reader = new BarCodeReader(fixture('mixed.png'), null, types);
    const actual = new Set(reader.readBarCodes().map(result => result.getCodeType()));
    assert.deepEqual(actual, new Set(types));
});

test("Read common linear, 2D, and postal types", () => {
    const samples = [
        ['code128.png', DecodeType.CODE_128, 'QUICK-START-128'],
        ['ean13.png', DecodeType.EAN_13, '5901234123457'],
        ['datamatrix.png', DecodeType.DATA_MATRIX, 'QUICK-START-DM'],
        ['pdf417.png', DecodeType.PDF_417, 'QUICK-START-PDF417'],
        ['postnet.png', DecodeType.POSTNET, '12345']
    ];
    for (const [name, type, text] of samples) {
        readOne(fixture(name), type, text, {
            configure: reader => reader.setQualitySettings(QualitySettings.getHighQuality())
        });
    }
});
