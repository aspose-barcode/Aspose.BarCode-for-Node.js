const { resolve } = require('node:path');

const dataDirectory = resolve(__dirname, '../../data');
const outputDirectory = resolve(__dirname, '../../output');

module.exports = { dataDirectory, outputDirectory };
