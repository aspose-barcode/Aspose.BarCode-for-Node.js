const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { licensed, png } = require('../../common/guide-support');

const { BarcodeGenerator, DataMatrixEncodeMode, EncodeTypes, Pdf417EncodeMode } = asposebarcode.generation;
const { BarCodeReader, DecodeType } = asposebarcode.recognition;

test("Recover binary Data Matrix and PDF417 payloads", () => {
    const bytes = Buffer.from([0x41, 0x00, 0xfe, 0x7f]);
    const dataMatrix = new BarcodeGenerator(EncodeTypes.DATA_MATRIX, '');
    dataMatrix.getParameters().getBarcode().getDataMatrix().setEncodeMode(DataMatrixEncodeMode.BINARY);
    dataMatrix.setCodeText(bytes);
    const pdf417 = new BarcodeGenerator(EncodeTypes.PDF_417, '');
    pdf417.getParameters().getBarcode().getPdf417().setEncodeMode(Pdf417EncodeMode.BINARY);
    pdf417.setCodeText(bytes);

    for (const [generator, type] of [[dataMatrix, DecodeType.DATA_MATRIX], [pdf417, DecodeType.PDF_417]]) {
        const reader = new BarCodeReader(png(generator), null, type);
        const results = reader.readBarCodes();
        assert.equal(results.length, 1);
        assert.equal(results[0].getCodeType(), type);
        const raw = Buffer.from(results[0].getCodeBytes());
        assert.ok(raw.length > 0);
        if (licensed) {
            assert.deepEqual(raw, bytes);
        }
    }
});
