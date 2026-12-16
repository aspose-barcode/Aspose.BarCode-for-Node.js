const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { png, readOne, save } = require('../../common/guide-support');

const { EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;
const {
    ComplexBarcodeGenerator,
    ComplexCodetextReader,
    HIBCLICCombinedCodetext,
    HIBCLICDateFormat,
    PrimaryData,
    SecondaryAndAdditionalData
} = asposebarcode.complexBarcode;

test("Generate an HIBC LIC label", () => {
    const primary = new PrimaryData();
    primary.setLabelerIdentificationCode('A999');
    primary.setProductOrCatalogNumber('12345');
    primary.setUnitOfMeasureID(1);

    const secondary = new SecondaryAndAdditionalData();
    secondary.setExpiryDateFormat(HIBCLICDateFormat.YYYYMMDD);
    secondary.setExpiryDate(new Date('2027-12-31T00:00:00Z'));
    secondary.setLotNumber('LOT123');
    secondary.setQuantity(30);
    const codetext = new HIBCLICCombinedCodetext();
    codetext.setBarcodeType(EncodeTypes.HIBCQRLIC);
    codetext.setPrimaryData(primary);
    codetext.setSecondaryAndAdditionalData(secondary);

        const generator = new ComplexBarcodeGenerator(codetext);
        generator.getParameters().getBarcode().getXDimension().setPixels(5);
        const file = save(generator, 'complex-hibc', 'hibc-lic.png');
        readOne(file, DecodeType.HIBCQRLIC);
        const decoded = ComplexCodetextReader.tryDecodeHIBCLIC(codetext.getConstructedCodetext());
        assert.equal(decoded.getPrimaryData().getProductOrCatalogNumber(), '12345');
});
