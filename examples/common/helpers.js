const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { asposebarcode } = require('aspose.barcode');
const { applyLicense } = require('./license');
const { fixture, outputPath } = require('./paths');

const { BarcodeGenerator, BarCodeImageFormat } = asposebarcode.generation;
const { BarCodeReader, DecodeType } = asposebarcode.recognition;
const licensed = applyLicense();

function png(generator) {
    return Buffer.from(generator.generateBarCodeImage(BarCodeImageFormat.PNG), 'base64');
}

function generate(type, text, configure) {
    const generator = new BarcodeGenerator(type, text);
    configure?.(generator.getParameters());
    return png(generator);
}

function save(generator, group, fileName, format = BarCodeImageFormat.PNG) {
    const file = outputPath(group, fileName);
    generator.save(file, format);
    return file;
}

function assertSingleBarcode(reader, expectedType, expectedText) {
    const results = reader.readBarCodes();
    assert.equal(results.length, 1);

    const [result] = results;
    assert.equal(result.getCodeType(), expectedType);

    // Evaluation mode exposes the full text for standard Code 39.
    if (expectedText !== undefined && (licensed || expectedType === DecodeType.CODE_39)) {
        assert.equal(result.getCodeText(), expectedText);
    } else {
        assert.ok(result.getCodeText().length > 0);
    }
    return result;
}

function readOne(source, type, text, { area = null, configure } = {}) {
    const reader = new BarCodeReader(source, area, type);
    configure?.(reader);
    return assertSingleBarcode(reader, type, text);
}

function pngSize(image) {
    const bytes = Buffer.isBuffer(image) ? image : readFileSync(image);
    // The PNG header stores width and height as big-endian integers in IHDR.
    assert.ok(bytes.length >= 24 && bytes.toString('ascii', 12, 16) === 'IHDR', 'Expected a PNG image');
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

module.exports = { assertSingleBarcode, fixture, generate, licensed, png, pngSize, readOne, save };
