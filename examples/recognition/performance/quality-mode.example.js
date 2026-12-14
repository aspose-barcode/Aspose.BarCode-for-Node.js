const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { BarcodeQualityMode, DecodeType, QualitySettings } = asposebarcode.recognition;

test("Set the expected barcode quality", () => {
    for (const [file, mode] of [['code128-clean.png', BarcodeQualityMode.HIGH], ['code128-noisy.png', BarcodeQualityMode.LOW]]) {
        const quality = QualitySettings.getHighQuality();
        quality.setBarcodeQuality(mode);
        readOne(fixture(file, 'performance'), DecodeType.CODE_128, undefined, {
            configure: reader => reader.setQualitySettings(quality)
        });
    }
});
