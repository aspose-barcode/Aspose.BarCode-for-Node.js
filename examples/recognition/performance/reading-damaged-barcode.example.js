const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { BarcodeQualityMode, DecodeType, DeconvolutionMode, QualitySettings } = asposebarcode.recognition;

test("Recover recognizable data from degraded inputs", () => {
    const noisySettings = QualitySettings.getHighQuality();
    noisySettings.setBarcodeQuality(BarcodeQualityMode.LOW);
    readOne(fixture('code128-noisy.png', 'performance'), DecodeType.CODE_128, undefined, {
        configure: reader => reader.setQualitySettings(noisySettings)
    });

    const blurredSettings = QualitySettings.getHighQuality();
    blurredSettings.setDeconvolution(DeconvolutionMode.SLOW);
    readOne(fixture('qr-blurred-mild.png', 'performance'), DecodeType.QR, undefined, {
        configure: reader => reader.setQualitySettings(blurredSettings)
    });
});
