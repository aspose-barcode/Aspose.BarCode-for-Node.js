const { mkdirSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { assertSingleBarcode } = require('../common/helpers');
const { applyLicense } = require('../common/license');
const { outputDirectory } = require('../common/paths');

const { BarcodeGenerator, BarCodeImageFormat, EncodeTypes, QRErrorLevel } = asposebarcode.generation;
const { BarCodeReader, DecodeType } = asposebarcode.recognition;

const licenseApplied = applyLicense();
const output = join(outputDirectory, 'quickstart');
mkdirSync(output, { recursive: true });

test('generates a Code 128 barcode and saves it as PNG', () => {
    const codeText = 'ABC-12345';
    const generator = new BarcodeGenerator(EncodeTypes.CODE_128, codeText);
    const parameters = generator.getParameters().getBarcode();
    parameters.getXDimension().setMillimeters(0.3);
    parameters.getBarHeight().setMillimeters(10);

    const file = join(output, 'code128.png');
    generator.save(file, BarCodeImageFormat.PNG);

    const reader = new BarCodeReader(file, null, DecodeType.CODE_128);
    assertSingleBarcode(reader, DecodeType.CODE_128, licenseApplied ? codeText : undefined);
});

test('generates a QR code with medium error correction', () => {
    const codeText = 'https://example.com/quick-start';
    const generator = new BarcodeGenerator(EncodeTypes.QR, codeText);
    const parameters = generator.getParameters().getBarcode();
    parameters.getXDimension().setMillimeters(0.5);
    parameters.getQR().setErrorLevel(QRErrorLevel.LEVEL_M);

    const file = join(output, 'qr.png');
    generator.save(file, BarCodeImageFormat.PNG);

    const reader = new BarCodeReader(file, null, DecodeType.QR);
    assertSingleBarcode(reader, DecodeType.QR, licenseApplied ? codeText : undefined);
});

test('generates an EAN-13 barcode from 13 digits including the check digit', () => {
    const codeText = '5901234123457';
    const generator = new BarcodeGenerator(EncodeTypes.EAN_13, codeText);

    const file = join(output, 'ean13.png');
    generator.save(file, BarCodeImageFormat.PNG);

    const reader = new BarCodeReader(file, null, DecodeType.EAN_13);
    assertSingleBarcode(reader, DecodeType.EAN_13, licenseApplied ? codeText : undefined);
});

test('generates a Code 39 image in memory', () => {
    const codeText = 'QUICK-START-39';
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, codeText);

    const base64Image = generator.generateBarCodeImage(BarCodeImageFormat.PNG);
    const imageBytes = Buffer.from(base64Image, 'base64');

    const reader = new BarCodeReader(imageBytes, null, DecodeType.CODE_39);
    assertSingleBarcode(reader, DecodeType.CODE_39, codeText);
});

test('generates Data Matrix, PDF417, and GS1-128 images', () => {
    const samples = [
        [EncodeTypes.DATA_MATRIX, DecodeType.DATA_MATRIX, 'QUICK-START-DM', 'datamatrix.png'],
        [EncodeTypes.PDF_417, DecodeType.PDF_417, 'QUICK-START-PDF417', 'pdf417.png'],
        [EncodeTypes.GS_1_CODE_128, DecodeType.GS_1_CODE_128, '(01)09506000134352(10)LOT123', 'gs1-128.png']
    ];
    for (const [encodeType, decodeType, codeText, fileName] of samples) {
        const generator = new BarcodeGenerator(encodeType, codeText);
        const file = join(output, fileName);
        generator.save(file, BarCodeImageFormat.PNG);

        const reader = new BarCodeReader(file, null, decodeType);
        assertSingleBarcode(reader, decodeType, licenseApplied ? codeText : undefined);
    }
});
