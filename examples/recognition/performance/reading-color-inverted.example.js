const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { DecodeType, InverseImageMode, QualitySettings } = asposebarcode.recognition;

test("Enable inverse image recognition", () => {
    const settings = QualitySettings.getNormalQuality();
    settings.setInverseImage(InverseImageMode.ENABLED);
    readOne(fixture('inverted-qr.png'), DecodeType.QR, 'https://example.com/quick-start', {
        configure: reader => reader.setQualitySettings(settings)
    });
});
