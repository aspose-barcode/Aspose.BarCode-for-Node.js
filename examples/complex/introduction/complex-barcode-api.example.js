const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { licensed, png, readOne } = require('../../common/guide-support');

const { EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;
const {
    ComplexBarcodeGenerator,
    ComplexCodetextReader,
    HIBCPASCodetext,
    HIBCPASDataLocation,
    HIBCPASDataType
} = asposebarcode.complexBarcode;

test("Recognize the carrier and decode the model", () => {
    const pas = new HIBCPASCodetext();
    pas.setBarcodeType(EncodeTypes.HIBC_DATA_MATRIX_PAS);
    pas.setDataLocation(HIBCPASDataLocation.PATIENT);
    pas.addRecord(HIBCPASDataType.LABELER_IDENTIFICATION_CODE, 'A123');
    pas.addRecord(HIBCPASDataType.MANUFACTURER_SERIAL_NUMBER, 'SERIAL123');

        const image = png(new ComplexBarcodeGenerator(pas));
        const result = readOne(image, DecodeType.HIBC_DATA_MATRIX_PAS);
        const payload = licensed ? result.getCodeText() : pas.getConstructedCodetext();
        const decoded = ComplexCodetextReader.tryDecodeHIBCPAS(payload);
        assert.equal(decoded.getRecords().length, 2);
});
