const assert = require('node:assert/strict');
const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { licensed, png, readOne } = require('../../common/guide-support');

const { DecodeType } = asposebarcode.recognition;
const {
    ComplexBarcodeGenerator,
    ComplexCodetextReader,
    SubfileProperties,
    USADriveIdCodetext,
    USADriveIdHairColor
} = asposebarcode.complexBarcode;

test("Build and recognize a synthetic Driver ID payload", () => {
    const codetext = new USADriveIdCodetext();
    codetext.setIssuerIdentificationNumber('636026');
    codetext.setAAMVAVersionNumber('08');
    codetext.setJurisdictionVersionNumber('00');
    codetext.setNumberOfEntries(1);
    codetext.addSubfileDesignator(new SubfileProperties('DL'));
    const fields = codetext.getMandatoryElements();
    fields.setFamilyName('DOE');
    fields.setFirstName('JORDAN');
    fields.setDateOfBirth(new Date('1990-05-20T00:00:00Z'));
    fields.setCustomerIDNumber('DEMO123');
    codetext.getOptionalElements().setHairColor(USADriveIdHairColor.BROWN);

    const result = readOne(png(new ComplexBarcodeGenerator(codetext)), DecodeType.PDF_417);
    const payload = licensed ? result.getCodeText() : codetext.getConstructedCodetext();
    const decoded = ComplexCodetextReader.tryDecodeUSADriveId(payload);
    assert.equal(decoded.getMandatoryElements().getCustomerIDNumber(), 'DEMO123');
    assert.equal(decoded.getMandatoryElements().getFirstName(), 'JORDAN');
});
