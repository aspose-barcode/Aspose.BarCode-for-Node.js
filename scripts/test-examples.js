const { spawnSync } = require('node:child_process');
const { readdirSync } = require('node:fs');
const { join } = require('node:path');

function findExampleFiles(directory, files = []) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);
        if (entry.isDirectory()) {
            findExampleFiles(path, files);
        } else if (entry.isFile() && entry.name.endsWith('.example.js')) {
            files.push(path);
        }
    }
    return files;
}

const exampleFiles = findExampleFiles(join(__dirname, '../examples')).sort();
if (exampleFiles.length === 0) {
    throw new Error('No *.example.js files found under examples/.');
}

const result = spawnSync(process.execPath, ['--test', ...exampleFiles], { stdio: 'inherit' });
if (result.error) {
    throw result.error;
}
process.exitCode = result.status ?? 1;
