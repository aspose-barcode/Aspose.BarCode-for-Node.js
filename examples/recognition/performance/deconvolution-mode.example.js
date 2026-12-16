const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, readOne } = require('../../common/helpers');

const { DecodeType, DeconvolutionMode, QualitySettings } = asposebarcode.recognition;

test("Apply slow deconvolution to a blurred QR", () => {
    const quality = QualitySettings.getHighQuality();
    quality.setDeconvolution(DeconvolutionMode.SLOW);
    readOne(fixture('qr-blurred-mild.png', 'performance'), DecodeType.QR, undefined, {
        configure: reader => reader.setQualitySettings(quality)
    });
});
