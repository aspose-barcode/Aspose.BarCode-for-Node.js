# Aspose.BarCode for Node.js via Java examples

Runnable JavaScript examples for generating and recognizing barcodes with Aspose.BarCode for Node.js via Java.

## Quick start

Install Node.js 22 or later and a supported JDK. The CI workflow runs on Node.js 22 and 24 with JDK 21. See the <a href="https://docs.aspose.com/barcode/nodejsjava/installation/" target="_blank" rel="noopener noreferrer">installation guide</a> for platform requirements.

Run these commands from the repository root.

```sh
npm ci
npm test
```

The project pins `aspose.barcode` to `26.11.0`. The `npm test` command finds every `*.example.js` file under `examples/` and runs those files with the built-in Node.js test runner. Use the same suffix for new executable examples to include them in the next run.

| Example file | Run separately | What it shows |
| --- | --- | --- |
| [quick-generation.example.js](examples/quickstart/quick-generation.example.js) | `npm run quickstart:generation` | Generate linear and matrix symbols, including Code 128, QR, EAN-13, Data Matrix, PDF417, and GS1-128. |
| [quick-recognition.example.js](examples/quickstart/quick-recognition.example.js) | `npm run quickstart:recognition` | Read files, buffers and Base64 data, select decode types, and apply regions of interest and quality settings. |

The generation examples write PNG files to `output/quickstart/`. The recognition examples use the PNG samples in [data/recognition/quickstart](data/recognition/quickstart/). To run the recognition examples against another copy of those samples, set `ASPOSE_BARCODE_FIXTURES` to its directory.

## Developer Guide examples

| Topic | Examples |
| --- | --- |
| Barcode generation | [examples/generation](examples/generation/) |
| Barcode recognition | [examples/recognition](examples/recognition/) |
| Complex barcodes | [examples/complex](examples/complex/) |

Run an individual example with `node --test examples/generation/overview/generate-code128.example.js`. The Developer Guide examples save generated images under `output/developer-guide/`. Recognition fixtures include samples from the <a href="https://github.com/aspose-barcode/Aspose.BarCode-for-Java/tree/master/src/test/resources" target="_blank" rel="noopener noreferrer">Java examples repository</a>. See the [license notice](data/recognition/LICENSE.java-examples) for the reused fixtures.

## Optional product license

The examples run in evaluation mode by default. In this mode, generated images include a watermark and the examples verify the full decoded text for standard Code 39. With a license, the examples also verify the full decoded text for the other sample symbologies. See <a href="https://docs.aspose.com/barcode/nodejsjava/licensing/" target="_blank" rel="noopener noreferrer">Licensing</a>.

Set `ASPOSE_BARCODE_NODEJS_LICENSE` to the absolute path to your Aspose.BarCode for Node.js via Java license before running the examples.

**PowerShell**

```powershell
$env:ASPOSE_BARCODE_NODEJS_LICENSE = 'C:\licenses\Aspose.BarCode.lic'
npm test
```

**Bash**

```bash
ASPOSE_BARCODE_NODEJS_LICENSE=/path/to/Aspose.BarCode.lic npm test
```

## Repository layout

| Directory | Contents |
| --- | --- |
| `examples/quickstart/` | Quick generation and recognition examples. |
| `examples/common/` | Shared paths, license setup and recognition assertions. |
| `examples/generation/` | Topic directories for the barcode generation examples. |
| `examples/recognition/` | Topic directories for the barcode recognition examples. |
| `examples/complex/` | Directory for complex barcode examples. |
| `data/` | Input files for examples. |
| `output/` | Generated files. Git ignores this directory. |

GitHub Actions runs `npm test` on pushes and pull requests. See the [CI workflow](.github/workflows/ci.yml).
