const { mkdirSync } = require('node:fs');
const { join, resolve } = require('node:path');

const dataDirectory = resolve(__dirname, '../../data');
const outputDirectory = resolve(__dirname, '../../output');

const fixtureDirectories = {
    quickstart: process.env.ASPOSE_BARCODE_FIXTURES || join(dataDirectory, 'quickstart'),
    complex: join(dataDirectory, 'complex'),
    performance: join(dataDirectory, 'recognition', 'performance'),
    'special-parameters': join(dataDirectory, 'recognition', 'special-parameters')
};

function fixture(name, group = 'quickstart') {
    if (!Object.hasOwn(fixtureDirectories, group)) {
        throw new Error(`Unknown fixture group: ${group}`);
    }
    return join(fixtureDirectories[group], name);
}

function outputPath(group, fileName) {
    const directory = group === 'quickstart'
        ? join(outputDirectory, 'quickstart')
        : join(outputDirectory, 'developer-guide', group);
    mkdirSync(directory, { recursive: true });
    return join(directory, fileName);
}

module.exports = { dataDirectory, outputDirectory, fixture, outputPath };
