const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, png, readOne, save } = require('../../common/guide-support');

const { BarcodeGenerator, Code128EncodeMode, CodeLocation, EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Generate Code 128 at 300 DPI", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_128, 'ABC-12345');
    const parameters = generator.getParameters();
    parameters.setResolution(300);
    const barcode = parameters.getBarcode();
    barcode.getXDimension().setMillimeters(0.33);
    barcode.getBarHeight().setMillimeters(18);
    barcode.getCodeTextParameters().setLocation(CodeLocation.BELOW);

    const file = save(generator, 'code128', 'print.png');
    readOne(file, DecodeType.CODE_128, 'ABC-12345');
});

test("Use numeric compaction", () => {
    const image = generate(EncodeTypes.CODE_128, '0123456789', parameters => {
        parameters.getBarcode().getCode128().setEncodeMode(Code128EncodeMode.CODE_C);
    });
    readOne(image, DecodeType.CODE_128, '0123456789');
});
