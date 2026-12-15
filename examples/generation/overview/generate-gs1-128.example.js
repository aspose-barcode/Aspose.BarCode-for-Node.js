const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { png, readOne, save } = require('../../common/guide-support');

const { BarcodeGenerator, EncodeTypes, GS1ValidationLevel } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Encode fixed- and variable-length GS1 fields", () => {
    const text = '(01)09506000134352(10)LOT123(21)SERIAL7';
    const generator = new BarcodeGenerator(EncodeTypes.GS_1_CODE_128, text);
    generator.getParameters().getBarcode().getGs1().setValidationLevel(GS1ValidationLevel.CONTENT);
    const file = save(generator, 'gs1-128', 'shipping-label.png');
    readOne(file, DecodeType.GS_1_CODE_128, text);
});
