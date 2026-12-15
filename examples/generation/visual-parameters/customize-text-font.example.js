const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, png, readOne, save } = require('../../common/guide-support');

const { BarcodeGenerator, CodeLocation, EncodeTypes, FontMode, TextAlignment } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Style the human-readable code text", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'TEXT-39');
    const codeText = generator.getParameters().getBarcode().getCodeTextParameters();
    codeText.setLocation(CodeLocation.ABOVE);
    codeText.setFontMode(FontMode.MANUAL);
    codeText.getFont().getSize().setPoint(12);
    codeText.setAlignment(TextAlignment.CENTER);
    codeText.setColor('#334A65');
    codeText.getSpace().setPixels(6);
    readOne(save(generator, 'text-font', 'text-above.png'), DecodeType.CODE_39, 'TEXT-39');
});

test("Hide the printed payload", () => {
    const image = generate(EncodeTypes.CODE_39, 'TEXT-39', parameters => {
        parameters.getBarcode().getCodeTextParameters().setLocation(CodeLocation.NONE);
    });
    readOne(image, DecodeType.CODE_39, 'TEXT-39');
});
