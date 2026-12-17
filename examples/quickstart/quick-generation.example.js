const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { png, readOne, save } = require('../common/helpers');

const { BarcodeGenerator, EncodeTypes, QRErrorLevel } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test('generates a Code 128 barcode and saves it as PNG', () => {
    const codeText = 'ABC-12345';
    const generator = new BarcodeGenerator(EncodeTypes.CODE_128, codeText);
    const parameters = generator.getParameters().getBarcode();
    parameters.getXDimension().setMillimeters(0.3);
    parameters.getBarHeight().setMillimeters(10);

    const file = save(generator, 'quickstart', 'code128.png');
    readOne(file, DecodeType.CODE_128, codeText);
});

test('generates a QR code with medium error correction', () => {
    const codeText = 'https://example.com/quick-start';
    const generator = new BarcodeGenerator(EncodeTypes.QR, codeText);
    const parameters = generator.getParameters().getBarcode();
    parameters.getXDimension().setMillimeters(0.5);
    parameters.getQR().setErrorLevel(QRErrorLevel.LEVEL_M);

    const file = save(generator, 'quickstart', 'qr.png');
    readOne(file, DecodeType.QR, codeText);
});

test('generates an EAN-13 barcode from 13 digits including the check digit', () => {
    const codeText = '5901234123457';
    const generator = new BarcodeGenerator(EncodeTypes.EAN_13, codeText);

    const file = save(generator, 'quickstart', 'ean13.png');
    readOne(file, DecodeType.EAN_13, codeText);
});

test('generates a Code 39 image in memory', () => {
    const codeText = 'QUICK-START-39';
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, codeText);

    readOne(png(generator), DecodeType.CODE_39, codeText);
});

test('generates Data Matrix, PDF417, and GS1-128 images', () => {
    const samples = [
        [EncodeTypes.DATA_MATRIX, DecodeType.DATA_MATRIX, 'QUICK-START-DM', 'datamatrix.png'],
        [EncodeTypes.PDF_417, DecodeType.PDF_417, 'QUICK-START-PDF417', 'pdf417.png'],
        [EncodeTypes.GS_1_CODE_128, DecodeType.GS_1_CODE_128, '(01)09506000134352(10)LOT123', 'gs1-128.png']
    ];
    for (const [encodeType, decodeType, codeText, fileName] of samples) {
        const generator = new BarcodeGenerator(encodeType, codeText);
        const file = save(generator, 'quickstart', fileName);
        readOne(file, decodeType, codeText);
    }
});
