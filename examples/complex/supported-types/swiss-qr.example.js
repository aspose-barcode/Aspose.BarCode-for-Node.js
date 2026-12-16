const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { licensed, png, readOne, save } = require('../../common/guide-support');

const { DecodeType } = asposebarcode.recognition;
const {
    Address,
    ComplexBarcodeGenerator,
    ComplexCodetextReader,
    QrBillStandardVersion,
    SwissQRCodetext
} = asposebarcode.complexBarcode;

test("Create and verify a Swiss QR payment model", () => {
    const codetext = new SwissQRCodetext();
    const bill = codetext.getBill();
    bill.setVersion(QrBillStandardVersion.V2_0);
    bill.setAccount('CH4431999123000889012');
    bill.setAmount(100.25);
    bill.setCurrency('CHF');
    const creditor = new Address();
    creditor.setName('Demo Supplies AG');
    creditor.setStreet('Rue du Lac');
    creditor.setHouseNo('12');
    creditor.setPostalCode('2501');
    creditor.setTown('Biel');
    creditor.setCountryCode('CH');
    bill.setCreditor(creditor);
    bill.setReference('210000000003139471430009017');
    bill.setUnstructuredMessage('Invoice DEMO-1');

        const generator = new ComplexBarcodeGenerator(codetext);
        const file = save(generator, 'swiss-qr', 'bill.png');
        const result = readOne(file, DecodeType.QR);
        const payload = licensed ? result.getCodeText() : codetext.getConstructedCodetext();
        const decoded = ComplexCodetextReader.tryDecodeSwissQR(payload);
        assert.equal(decoded.getBill().getAccount(), bill.getAccount());
        assert.equal(decoded.getBill().getAmount(), 100.25);
        assert.equal(decoded.getBill().getCreditor().getTown(), 'Biel');
});
