const { createReadStream, readFileSync } = require('node:fs');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { DecodeType } = asposebarcode.recognition;

test("Read from a path, Buffer, or Base64 string", () => {
    const path = fixture('code39.png');
    const bytes = readFileSync(path);
    for (const input of [path, bytes, bytes.toString('base64')]) {
        readOne(input, DecodeType.CODE_39, 'QUICK-START-39');
    }
});

test("Read from a Node.js stream", async () => {
    const chunks = [];
    for await (const chunk of createReadStream(fixture('code39.png'))) {
        chunks.push(chunk);
    }
    readOne(Buffer.concat(chunks), DecodeType.CODE_39, 'QUICK-START-39');
});
