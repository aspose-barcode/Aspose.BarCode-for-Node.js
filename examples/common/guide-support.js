const { mkdirSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const { asposebarcode } = require('aspose.barcode');
const { assertSingleBarcode } = require('./helpers');
const { applyLicense } = require('./license');
const { dataDirectory, outputDirectory } = require('./paths');

const { BarcodeGenerator, BarCodeImageFormat } = asposebarcode.generation;
const { BarCodeReader, DecodeType } = asposebarcode.recognition;
const licensed = applyLicense();

function fixture(name, group = 'quickstart') {
    return join(dataDirectory, 'recognition', group, name);
}

function png(generator) {
    return Buffer.from(generator.generateBarCodeImage(BarCodeImageFormat.PNG), 'base64');
}

function generate(type, text, configure) {
    const generator = new BarcodeGenerator(type, text);
    configure?.(generator.getParameters());
    return png(generator);
}

function save(generator, group, fileName, format = BarCodeImageFormat.PNG) {
    const directory = join(outputDirectory, 'developer-guide', group);
    mkdirSync(directory, { recursive: true });
    const file = join(directory, fileName);
    generator.save(file, format);
    return file;
}

function readOne(source, type, text, options = {}) {
    const reader = new BarCodeReader(source, options.area ?? null, type);
    options.configure?.(reader);
    const expectedText = licensed || type === DecodeType.CODE_39 ? text : undefined;
    return assertSingleBarcode(reader, type, expectedText);
}

function pngSize(image) {
    const bytes = Buffer.isBuffer(image) ? image : readFileSync(image);
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

module.exports = { fixture, generate, licensed, png, pngSize, readOne, save };
