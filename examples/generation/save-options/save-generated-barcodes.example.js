const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { Readable } = require('node:stream');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { png, readOne, save } = require('../../common/guide-support');

const { BarCodeImageFormat, BarcodeGenerator, EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;

test("Save raster and vector output", () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'SAVE-39');
    const pngFile = save(generator, 'save-options', 'barcode.png', BarCodeImageFormat.PNG);
    const gifFile = save(generator, 'save-options', 'barcode.gif', BarCodeImageFormat.GIF);
    const svgFile = save(generator, 'save-options', 'barcode.svg', BarCodeImageFormat.SVG);

    readOne(pngFile, DecodeType.CODE_39, 'SAVE-39');
    assert.match(readFileSync(gifFile).subarray(0, 6).toString('ascii'), /^GIF8[79]a$/);
    assert.match(readFileSync(svgFile, 'utf8'), /<svg\b/);
});

test("Return a PNG stream", async () => {
    const generator = new BarcodeGenerator(EncodeTypes.CODE_39, 'STREAM-39');
    const base64 = generator.generateBarCodeImage(BarCodeImageFormat.PNG);
    const stream = Readable.from([Buffer.from(base64, 'base64')]);
    const chunks = [];
    for await (const chunk of stream) {
        chunks.push(chunk);
    }
    readOne(Buffer.concat(chunks), DecodeType.CODE_39, 'STREAM-39');
});
