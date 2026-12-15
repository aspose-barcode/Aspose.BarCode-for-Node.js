const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { generate, png, readOne, save } = require('../../common/guide-support');

const {
    BarcodeGenerator,
    ECIEncodings,
    EncodeTypes,
    MicroQRVersion,
    QREncodeMode,
    QRErrorLevel
} = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Generate QR with error correction", () => {
    const generator = new BarcodeGenerator(EncodeTypes.QR, 'https://example.com/quick-start');
    const barcode = generator.getParameters().getBarcode();
    barcode.getXDimension().setPixels(5);
    barcode.getQR().setErrorLevel(QRErrorLevel.LEVEL_Q);
    readOne(save(generator, 'qr', 'url.png'), DecodeType.QR, 'https://example.com/quick-start');
});

test("Encode Unicode using UTF-8 ECI", () => {
    const text = 'QR Café 東京';
    const image = generate(EncodeTypes.QR, text, parameters => {
        const qr = parameters.getBarcode().getQR();
        qr.setEncodeMode(QREncodeMode.ECI);
        qr.setECIEncoding(ECIEncodings.UTF8);
    });
    readOne(image, DecodeType.QR, text);
});

test("Generate a Micro QR symbol", () => {
    const image = generate(EncodeTypes.MICRO_QR, '12345', parameters => {
        const barcode = parameters.getBarcode();
        barcode.getXDimension().setPixels(6);
        barcode.getQR().setMicroQRVersion(MicroQRVersion.M3);
        barcode.getQR().setErrorLevel(QRErrorLevel.LEVEL_L);
    });
    readOne(image, DecodeType.MICRO_QR, '12345');
});
