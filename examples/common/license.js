const { asposebarcode } = require('aspose.barcode');

function applyLicense() {
    const licensePath = process.env.ASPOSE_BARCODE_NODEJS_LICENSE;
    if (!licensePath) {
        return false;
    }

    new asposebarcode.License().setLicense(licensePath);
    return true;
}

module.exports = { applyLicense };
