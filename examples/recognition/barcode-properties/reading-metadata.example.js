const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, readOne } = require('../../common/guide-support');

const { EncodeTypes, QRErrorLevel, QRVersion } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Read QR version and error level", () => {
    const image = generate(EncodeTypes.QR, 'Metadata QR', parameters => {
        const qr = parameters.getBarcode().getQR();
        qr.setVersion(QRVersion.VERSION_05);
        qr.setErrorLevel(QRErrorLevel.LEVEL_Q);
    });
    const result = readOne(image, DecodeType.QR, 'Metadata QR');
    const qr = result.getExtended().getQR();
    assert.equal(qr.getVersion(), QRVersion.VERSION_05);
    assert.equal(qr.getErrorLevel(), QRErrorLevel.LEVEL_Q);
});

test("Read Macro PDF417 metadata", () => {
    const image = generate(EncodeTypes.MACRO_PDF_417, 'Structured PDF417 Data', parameters => {
        const pdf = parameters.getBarcode().getPdf417();
        pdf.setMacroPdf417FileID(123);
        pdf.setMacroPdf417SegmentID(0);
        pdf.setMacroPdf417SegmentsCount(2);
    });
    const result = readOne(image, DecodeType.MACRO_PDF_417, 'Structured PDF417 Data');
    const pdf = result.getExtended().getPdf417();
    assert.equal(Number(pdf.getMacroPdf417FileID()), 123);
    assert.equal(pdf.getMacroPdf417SegmentID(), 0);
});
