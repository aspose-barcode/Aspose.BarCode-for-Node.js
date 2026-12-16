const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { licensed, png, readOne } = require('../../common/guide-support');

const { DecodeType, QualitySettings } = asposebarcode.recognition;
const {
    ComplexBarcodeGenerator,
    ComplexCodetextReader,
    MaxiCodeCodetextMode2,
    MaxiCodeCodetextMode3,
    MaxiCodeStructuredSecondMessage
} = asposebarcode.complexBarcode;

test("Generate MaxiCode modes 2 and 3", () => {
    const cases = [
        [new MaxiCodeCodetextMode2(), '524032140'],
        [new MaxiCodeCodetextMode3(), 'B1050']
    ];
    for (const [codetext, postalCode] of cases) {
        codetext.setPostalCode(postalCode);
        codetext.setCountryCode(56);
        codetext.setServiceCategory(999);
        const message = new MaxiCodeStructuredSecondMessage();
        message.setYear(26);
        message.add('DEMO SHIPMENT');
        message.add('WAREHOUSE 12');
        codetext.setSecondMessage(message);
        const generator = new ComplexBarcodeGenerator(codetext);
        generator.getParameters().getBarcode().getXDimension().setPixels(8);
        const result = readOne(png(generator), DecodeType.MAXI_CODE, undefined, {
            configure: reader => reader.setQualitySettings(QualitySettings.getHighQuality())
        });
        const mode = result.getExtended().getMaxiCode().getMode();
        const payload = licensed ? result.getCodeText() : codetext.getConstructedCodetext();
        const decoded = ComplexCodetextReader.tryDecodeMaxiCode(mode, payload);
        assert.equal(decoded.getPostalCode().trim(), postalCode);
    }
});
