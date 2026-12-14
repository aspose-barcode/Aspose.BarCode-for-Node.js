const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { DecodeType, QualitySettings } = asposebarcode.recognition;

test("Use high performance on a clean symbol", () => {
    const inputs = [
        ['qr.png', DecodeType.QR, 'https://example.com/quick-start'],
        ['code128.png', DecodeType.CODE_128, 'QUICK-START-128']
    ];
    for (const [file, type, text] of inputs) {
        readOne(fixture(file), type, text, {
            configure: reader => reader.setQualitySettings(QualitySettings.getHighPerformance())
        });
    }
});
