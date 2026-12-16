const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { licensed, png, readOne } = require('../../common/guide-support');

const { EncodeTypes } = asposebarcode.generation;
const { DecodeType } = asposebarcode.recognition;
const {
    Address,
    ComplexBarcodeGenerator,
    ComplexCodetextReader,
    HIBCPASCodetext,
    HIBCPASDataLocation,
    HIBCPASDataType,
    QrBillStandardVersion,
    SwissQRCodetext
} = asposebarcode.complexBarcode;

test("Round-trip Swiss QR and HIBC PAS", () => {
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

    const pas = new HIBCPASCodetext();
    pas.setBarcodeType(EncodeTypes.HIBC_DATA_MATRIX_PAS);
    pas.setDataLocation(HIBCPASDataLocation.PATIENT);
    pas.addRecord(HIBCPASDataType.LABELER_IDENTIFICATION_CODE, 'A123');
    pas.addRecord(HIBCPASDataType.MANUFACTURER_SERIAL_NUMBER, 'SERIAL123');

        const cases = [
            [codetext, DecodeType.QR, ComplexCodetextReader.tryDecodeSwissQR],
            [pas, DecodeType.HIBC_DATA_MATRIX_PAS, ComplexCodetextReader.tryDecodeHIBCPAS]
        ];
        const models = cases.map(([source, type, decode]) => {
            const result = readOne(png(new ComplexBarcodeGenerator(source)), type);
            const text = licensed ? result.getCodeText() : source.getConstructedCodetext();
            return decode(text);
        });
        assert.equal(models[0].getBill().getReference(), '210000000003139471430009017');
        assert.equal(models[1].getRecords()[1].getData(), 'SERIAL123');
});
