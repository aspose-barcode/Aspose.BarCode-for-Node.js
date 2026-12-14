const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { CustomerInformationInterpretingType, DecodeType, QualitySettings } = asposebarcode.recognition;

test("Read Australia Post customer information", () => {
    const cases = [
        ['australian-post-ctable.png', CustomerInformationInterpretingType.C_TABLE, '5912345678ABCde'],
        ['australian-post-ntable.png', CustomerInformationInterpretingType.N_TABLE, '59123456781234567'],
        ['australian-post-other.png', CustomerInformationInterpretingType.OTHER, '59123456780123012301230123']
    ];
    for (const [file, interpretation, text] of cases) {
        readOne(fixture(file, 'special-parameters'), DecodeType.AUSTRALIA_POST, text, {
            configure: reader => {
                reader.setQualitySettings(QualitySettings.getHighQuality());
                reader.getBarcodeSettings().getAustraliaPost().setCustomerInformationInterpretingType(interpretation);
            }
        });
    }
});
