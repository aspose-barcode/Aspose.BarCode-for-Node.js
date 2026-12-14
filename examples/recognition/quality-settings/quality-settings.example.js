const { test } = require('node:test');
const { asposebarcode } = require('aspose.barcode');
const { fixture, png, readOne } = require('../../common/guide-support');

const { DecodeType, QualitySettings } = asposebarcode.recognition;

test("Select a quality preset for a workload", () => {
    const presets = [
        QualitySettings.getHighPerformance(),
        QualitySettings.getNormalQuality(),
        QualitySettings.getHighQuality(),
        QualitySettings.getMaxQuality()
    ];
    for (const quality of presets) {
        readOne(fixture('code39.png'), DecodeType.CODE_39, 'QUICK-START-39', {
            configure: reader => reader.setQualitySettings(quality)
        });
    }
});
