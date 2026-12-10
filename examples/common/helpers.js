const assert = require('node:assert/strict');

function assertSingleBarcode(reader, expectedType, expectedText) {
    const results = reader.readBarCodes();
    assert.equal(results.length, 1);

    const [result] = results;
    assert.equal(result.getCodeType(), expectedType);
    if (expectedText === undefined) {
        assert.ok(result.getCodeText().length > 0);
    } else {
        assert.equal(result.getCodeText(), expectedText);
    }

    return result;
}

module.exports = { assertSingleBarcode };
