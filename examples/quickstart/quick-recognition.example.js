const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { assertSingleBarcode } = require('../common/helpers');
const { applyLicense } = require('../common/license');
const { dataDirectory } = require('../common/paths');

const {
    BarCodeConfidence, BarCodeReader, ChecksumValidation, DecodeType,
    InverseImageMode, QualitySettings, XDimensionMode
} = asposebarcode.recognition;

const fixtures = process.env.ASPOSE_BARCODE_FIXTURES
    || join(dataDirectory, 'recognition', 'quickstart');
const code39Text = 'QUICK-START-39';
const qrText = 'https://example.com/quick-start';
const gs1Text = '(01)09506000134352(10)LOT123(21)SERIAL7';
const mixedTypes = [DecodeType.CODE_39, DecodeType.QR];
const leftArea = { x: 0, y: 0, width: 940, height: 300 };
const rightArea = { x: 960, y: 0, width: 240, height: 300 };
const licenseApplied = applyLicense();

function image(name) {
    return join(fixtures, name);
}

function assertSingleResult(reader, expectedType, expectedText) {
    // Evaluation mode returns the full payload for standard Code 39.
    const checkFullText = licenseApplied || expectedType === DecodeType.CODE_39;
    return assertSingleBarcode(reader, expectedType, checkFullText ? expectedText : undefined);
}

test('reads one requested type from a file', () => {
    const reader = new BarCodeReader(image('code39.png'), null, DecodeType.CODE_39);
    const result = assertSingleResult(reader, DecodeType.CODE_39, code39Text);

    assert.equal(result.getCodeTypeName(), 'Code39');
    assert.deepEqual(Buffer.from(result.getCodeBytes()), Buffer.from(code39Text, 'ascii'));
});

test('recognizes two requested types in a single image', () => {
    const reader = new BarCodeReader(image('mixed.png'), null, mixedTypes);
    const types = reader.readBarCodes().map(result => result.getCodeType());
    assert.deepEqual(new Set(types), new Set(mixedTypes));
    assert.equal(types.length, 2);
});

test('finds both fixture types when searching all supported types', () => {
    const reader = new BarCodeReader(image('mixed.png'), null, DecodeType.ALL_SUPPORTED_TYPES);
    const types = reader.readBarCodes().map(result => result.getCodeType());
    for (const type of mixedTypes) {
        assert.ok(types.includes(type), `Expected decode type ${type}`);
    }
});

test('reads the same image from a Buffer and a Base64 string', () => {
    const bytes = readFileSync(image('code39.png'));
    for (const source of [bytes, bytes.toString('base64')]) {
        const reader = new BarCodeReader(source, null, DecodeType.CODE_39);
        assertSingleResult(reader, DecodeType.CODE_39, code39Text);
    }
});

test('reads only the QR code when scanning the right region', () => {
    const reader = new BarCodeReader(image('mixed.png'), rightArea, mixedTypes);
    assertSingleResult(reader, DecodeType.QR, qrText);
});

test('reads both symbols when scanning two regions', () => {
    const reader = new BarCodeReader(image('mixed.png'), [leftArea, rightArea], mixedTypes);
    const results = reader.readBarCodes();
    assert.equal(results.length, 2);
    assert.deepEqual(new Set(results.map(result => result.getCodeType())), new Set(mixedTypes));
});

test('reports the QR region and confidence', () => {
    const reader = new BarCodeReader(image('qr.png'), null, DecodeType.QR);
    const result = assertSingleResult(reader, DecodeType.QR, qrText);
    const rectangle = result.getRegion().getRectangle();

    assert.ok(rectangle.width > 0 && rectangle.height > 0);
    assert.equal(result.getRegion().getPoints().length, 4);
    assert.equal(result.getConfidence(), BarCodeConfidence.STRONG);
});

test('reads with each quality preset', () => {
    const cases = [
        ['code39.png', QualitySettings.getHighPerformance()],
        ['code39.png', QualitySettings.getNormalQuality()],
        ['low-contrast-code39.png', QualitySettings.getHighQuality()],
        ['low-contrast-code39.png', QualitySettings.getMaxQuality()]
    ];

    for (const [file, quality] of cases) {
        const reader = new BarCodeReader(image(file), null, DecodeType.CODE_39);
        reader.setQualitySettings(quality);
        assertSingleResult(reader, DecodeType.CODE_39, code39Text);
    }
});

test('applies a minimum X-dimension in pixels', () => {
    const reader = new BarCodeReader(image('code39.png'), null, DecodeType.CODE_39);
    const quality = QualitySettings.getNormalQuality();
    quality.setXDimension(XDimensionMode.USE_MINIMAL_X_DIMENSION);
    quality.setMinimalXDimension(2);
    reader.setQualitySettings(quality);
    assertSingleResult(reader, DecodeType.CODE_39, code39Text);
});

test('reads a light-on-dark QR code with inverse image recognition enabled', () => {
    const reader = new BarCodeReader(image('inverted-qr.png'), null, DecodeType.QR);
    const quality = QualitySettings.getNormalQuality();
    quality.setInverseImage(InverseImageMode.ENABLED);
    reader.setQualitySettings(quality);
    assertSingleResult(reader, DecodeType.QR, qrText);
});

test('reads a rotated QR code without rotating the input first', () => {
    const reader = new BarCodeReader(image('rotated-qr.png'), null, DecodeType.QR);
    assertSingleResult(reader, DecodeType.QR, qrText);
});

test('validates an optional Code 39 checksum', () => {
    const reader = new BarCodeReader(image('code39-checksum.png'), null, DecodeType.CODE_39);
    reader.getBarcodeSettings().setChecksumValidation(ChecksumValidation.ON);
    assertSingleResult(reader, DecodeType.CODE_39, code39Text + 'C');

    const noChecksum = new BarCodeReader(image('code39.png'), null, DecodeType.CODE_39);
    noChecksum.getBarcodeSettings().setChecksumValidation(ChecksumValidation.ON);
    assert.deepEqual(noChecksum.readBarCodes(), []);
});

test('reuses the reader for a batch of images', () => {
    const reader = new BarCodeReader();
    reader.setBarCodeReadType(DecodeType.CODE_39);
    for (const [file, payload] of [['code39.png', code39Text], ['code39-batch.png', 'BATCH-SAMPLE-39']]) {
        reader.setBarCodeImage(image(file));
        assertSingleResult(reader, DecodeType.CODE_39, payload);
    }
});

test('returns an empty result array for a valid image without barcodes', () => {
    const reader = new BarCodeReader(image('blank.png'), null, DecodeType.CODE_39);
    assert.deepEqual(reader.readBarCodes(), []);
});

test('throws for invalid image data', () => {
    assert.throws(() => {
        const reader = new BarCodeReader(Buffer.from('not an image'), null, DecodeType.CODE_39);
        reader.readBarCodes();
    });
});

const symbologies = [
    ['Code 39 Full ASCII', 'code39-full-ascii.png', DecodeType.CODE_39_FULL_ASCII, 'Quick start!'],
    ['Code 93', 'code93.png', DecodeType.CODE_93, 'QUICK-START-93'],
    ['Code 128', 'code128.png', DecodeType.CODE_128, 'QUICK-START-128'],
    ['EAN-13', 'ean13.png', DecodeType.EAN_13, '5901234123457'],
    ['UPC-A', 'upca.png', DecodeType.UPCA, '036000291452'],
    ['ITF-14', 'itf14.png', DecodeType.ITF_14, '10012345678902'],
    ['QR Code', 'qr.png', DecodeType.QR, qrText],
    ['Data Matrix', 'datamatrix.png', DecodeType.DATA_MATRIX, 'QUICK-START-DM'],
    ['PDF417', 'pdf417.png', DecodeType.PDF_417, 'QUICK-START-PDF417'],
    ['Aztec', 'aztec.png', DecodeType.AZTEC, 'QUICK-START-AZTEC'],
    ['Postnet', 'postnet.png', DecodeType.POSTNET, '12345', true],
    ['Planet', 'planet.png', DecodeType.PLANET, '12345678901', true],
    ['Intelligent Mail', 'intelligent-mail.png', DecodeType.ONE_CODE, '01234567094987654321', true],
    ['GS1-128', 'gs1-128.png', DecodeType.GS_1_CODE_128, gs1Text],
    ['GS1 Data Matrix', 'gs1-datamatrix.png', DecodeType.GS_1_DATA_MATRIX, gs1Text],
    ['GS1 QR Code', 'gs1-qr.png', DecodeType.GS_1_QR, gs1Text]
];

for (const [label, file, type, payload, useHighQuality] of symbologies) {
    test(`recognizes ${label}`, () => {
        const reader = new BarCodeReader(image(file), null, type);
        if (useHighQuality) {
            reader.setQualitySettings(QualitySettings.getHighQuality());
        }
        assertSingleResult(reader, type, payload);
    });
}
