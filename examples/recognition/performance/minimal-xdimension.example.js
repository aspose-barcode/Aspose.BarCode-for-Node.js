const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, readOne } = require('../../common/guide-support');

const { EncodeTypes } = asposebarcode.generation;
const { DecodeType, QualitySettings, XDimensionMode } = asposebarcode.recognition;

test("Set a minimum X-dimension in pixels", () => {
    for (const pixels of [2, 4]) {
        const image = generate(EncodeTypes.CODE_39, 'MODULE-39', parameters => {
            parameters.getBarcode().getXDimension().setPixels(pixels);
        });
        const quality = QualitySettings.getNormalQuality();
        quality.setXDimension(XDimensionMode.USE_MINIMAL_X_DIMENSION);
        quality.setMinimalXDimension(pixels);
        readOne(image, DecodeType.CODE_39, 'MODULE-39', {
            configure: reader => reader.setQualitySettings(quality)
        });
    }
});
