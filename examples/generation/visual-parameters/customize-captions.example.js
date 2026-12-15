const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { png, readOne, save } = require('../../common/guide-support');

const { BarcodeGenerator, EncodeTypes, TextAlignment } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Add captions above and below", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'BOX-39');
    const parameters = generator.getParameters();
    const caption = parameters.getCaptionAbove();
    caption.setText('Warehouse inventory');
    caption.setVisible(true);
    caption.setAlignment(TextAlignment.CENTER);
    caption.setTextColor('#234063');
    caption.getFont().getSize().setPoint(12);
    caption.getPadding().getBottom().setPixels(8);

    const below = parameters.getCaptionBelow();
    below.setText('Receiving');
    below.setVisible(true);
    readOne(save(generator, 'captions', 'two-captions.png'), DecodeType.CODE_39, 'BOX-39');
});
