const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, licensed, readOne } = require('../../common/guide-support');

const { ECIEncodings, EncodeTypes, QREncodeMode } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Compare text detection and raw bytes", () => {
    const text = 'Café 東京';
    const image = generate(EncodeTypes.QR, text, parameters => {
        const qr = parameters.getBarcode().getQR();
        qr.setEncodeMode(QREncodeMode.ECI);
        qr.setECIEncoding(ECIEncodings.UTF8);
    });
    readOne(image, DecodeType.QR, text, {
        configure: reader => reader.getBarcodeSettings().setDetectEncoding(true)
    });

    const raw = readOne(image, DecodeType.QR, undefined, {
        configure: reader => reader.getBarcodeSettings().setDetectEncoding(false)
    });
    const bytes = Buffer.from(raw.getCodeBytes());
    assert.ok(bytes.length > 0);
    if (licensed) {
        assert.equal(bytes.toString('utf8'), text);
    }
});
