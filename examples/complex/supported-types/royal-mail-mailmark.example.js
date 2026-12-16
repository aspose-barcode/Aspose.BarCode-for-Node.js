const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, licensed, png, pngSize, readOne, save } = require('../../common/guide-support');

const { DecodeType, QualitySettings } = asposebarcode.recognition;
const {
    ComplexBarcodeGenerator,
    ComplexCodetextReader,
    Mailmark2DCodetext,
    Mailmark2DType,
    MailmarkCodetext
} = asposebarcode.complexBarcode;

test("Generate and decode Mailmark 4-state", () => {
    const codetext = new MailmarkCodetext();
    codetext.setFormat(1);
    codetext.setVersionID(1);
    codetext.setClass_('1');
    codetext.setSupplychainID(99);
    codetext.setItemID(12345678);
    codetext.setDestinationPostCodePlusDPS('XY11     ');
    const generator = new ComplexBarcodeGenerator(codetext);
    const file = save(generator, 'mailmark', 'mailmark-4-state.png');
    assert.ok(pngSize(file).width > 0);
    const input = licensed ? file : fixture('mailmark-4-state.png', 'complex');
    const result = readOne(input, DecodeType.MAILMARK, undefined, {
        configure: reader => reader.setQualitySettings(QualitySettings.getHighQuality())
    });
    const payload = licensed ? result.getCodeText() : codetext.getConstructedCodetext();
    const decoded = ComplexCodetextReader.tryDecodeMailmark(payload);
    assert.equal(Number(decoded.getItemID()), 12345678);
});

test("Generate and decode Mailmark 2D", () => {
    const codetext = new Mailmark2DCodetext();
    codetext.setUPUCountryID('JGB ');
    codetext.setInformationTypeID('0');
    codetext.setVersionID('1');
    codetext.setClass_('1');
    codetext.setSupplyChainID(1234567);
    codetext.setItemID(12345678);
    codetext.setDestinationPostCodeAndDPS('XY11     ');
    codetext.setRTSFlag('0');
    codetext.setReturnToSenderPostCode('B1 1AA');
    codetext.setCustomerContent('ABC123');
    codetext.setDataMatrixType(Mailmark2DType.TYPE_7);
    const result = readOne(png(new ComplexBarcodeGenerator(codetext)), DecodeType.DATA_MATRIX);
    const text = licensed ? result.getCodeText() : codetext.getConstructedCodetext().replace(/^\c40:/, '');
    const decoded = ComplexCodetextReader.tryDecodeMailmark2D(text);
    assert.ok(decoded);
    assert.equal(decoded.getCustomerContent().trim(), 'ABC123');
});
