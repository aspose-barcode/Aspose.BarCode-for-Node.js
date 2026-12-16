const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { licensed, png, readOne } = require('../../common/guide-support');

const { EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;
const {
    ComplexBarcodeGenerator,
    ComplexCodetextReader,
    HIBCLICCombinedCodetext,
    HIBCLICDateFormat,
    HIBCPASCodetext,
    HIBCPASDataLocation,
    HIBCPASDataType,
    PrimaryData,
    SecondaryAndAdditionalData
} = asposebarcode.complexBarcode;

test("Generate and decode HIBC LIC", () => {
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

        const result = readOne(png(new ComplexBarcodeGenerator(codetext)), DecodeType.HIBCQRLIC);
        const payload = licensed ? result.getCodeText() : codetext.getConstructedCodetext();
        const decoded = ComplexCodetextReader.tryDecodeHIBCLIC(payload);
        assert.equal(decoded.getPrimaryData().getProductOrCatalogNumber(), '12345');
        assert.equal(decoded.getSecondaryAndAdditionalData().getLotNumber(), 'LOT123');
});

test("Generate and decode HIBC PAS", () => {
    const pas = new HIBCPASCodetext();
    pas.setBarcodeType(EncodeTypes.HIBC_DATA_MATRIX_PAS);
    pas.setDataLocation(HIBCPASDataLocation.PATIENT);
    pas.addRecord(HIBCPASDataType.LABELER_IDENTIFICATION_CODE, 'A123');
    pas.addRecord(HIBCPASDataType.MANUFACTURER_SERIAL_NUMBER, 'SERIAL123');

        const result = readOne(png(new ComplexBarcodeGenerator(pas)), DecodeType.HIBC_DATA_MATRIX_PAS);
        const payload = licensed ? result.getCodeText() : pas.getConstructedCodetext();
        const decoded = ComplexCodetextReader.tryDecodeHIBCPAS(payload);
        assert.equal(decoded.getRecords()[1].getData(), 'SERIAL123');
});
