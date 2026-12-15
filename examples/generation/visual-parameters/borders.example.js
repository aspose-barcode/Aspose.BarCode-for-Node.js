const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, png, readOne, save } = require('../../common/guide-support');

const { BarcodeGenerator, BorderDashStyle, EncodeTypes, ITF14BorderType } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Add an outer image border", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'BORDER-39');
    const parameters = generator.getParameters();
    const border = parameters.getBorder();
    border.setVisible(true);
    border.setColor('#254A74');
    border.setDashStyle(BorderDashStyle.DASH);
    border.getWidth().setPixels(2);
    parameters.getBarcode().getPadding().getLeft().setPixels(20);
    parameters.getBarcode().getPadding().getRight().setPixels(20);
    readOne(save(generator, 'borders', 'outer-border.png'), DecodeType.CODE_39, 'BORDER-39');
});

test("Configure ITF-14 bearer bars", () => {
    const image = generate(EncodeTypes.ITF_14, '10012345678902', parameters => {
        parameters.getBarcode().getITF().setBorderType(ITF14BorderType.FRAME);
    });
    readOne(image, DecodeType.ITF_14, '10012345678902');
});
