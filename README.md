# Aspose.BarCode for Node.js via Java examples

Runnable JavaScript examples for generating and recognizing barcodes with Aspose.BarCode for Node.js via Java.

## Quick start

Install Node.js 22 or later and a supported JDK. The examples have been tested with Node.js 22 and 24 and JDK 21. See the <a href="https://docs.aspose.com/barcode/nodejsjava/installation/" target="_blank" rel="noopener noreferrer">installation guide</a> for platform requirements.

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

The generation examples write PNG files to `output/quickstart/`. The recognition examples use the PNG samples in [data/quickstart](data/quickstart/). Set `ASPOSE_BARCODE_FIXTURES` to use another copy of these samples in Quick Start and the recognition examples that share them. This setting leaves the other input directories unchanged.

## Developer Guide examples

| Topic | Examples |
| --- | --- |
| Barcode generation | [examples/generation](examples/generation/) |
| Barcode recognition | [examples/recognition](examples/recognition/) |
| Complex barcodes | [examples/complex](examples/complex/) |

Run an individual example with `node --test examples/generation/overview/generate-code128.example.js`. The Developer Guide examples save generated images under `output/developer-guide/`. Recognition fixtures include samples from the <a href="https://github.com/aspose-barcode/Aspose.BarCode-for-Java/tree/master/src/test/resources" target="_blank" rel="noopener noreferrer">Java examples repository</a>.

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

## Create an archive

Run the PowerShell script from the project root.

```powershell
.\scripts\create-examples-archive.ps1
```

The script copies the project to a temporary directory, writes `$env:TEMP\examples.zip` and removes its temporary copy. Running it again replaces the previous archive. Extract the ZIP into an empty folder, then run `npm ci` and `npm test` there.

The script skips `.git`, `.github`, `.idea`, `node_modules` and `output` directories, symbolic links, junctions and `data/license/Aspose.BarCode.NodeJsviaJava.256.lic`. Check for other local files before sharing the archive. Git ignore rules do not control its contents.

## Repository layout

| Directory | Contents |
| --- | --- |
| `examples/quickstart/` | Quick generation and recognition examples. |
| `examples/common/` | Shared paths, license setup and recognition assertions. |
| `examples/generation/` | Topic directories for the barcode generation examples. |
| `examples/recognition/` | Topic directories for the barcode recognition examples. |
| `examples/complex/` | Directory for complex barcode examples. |
| `data/quickstart/` | Shared input images for Quick Start and recognition examples. |
| `data/recognition/performance/` | Images with noise, blur or reduced resolution. |
| `data/recognition/special-parameters/` | Australia Post samples and a damaged Code 39 image. |
| `data/complex/` | Mailmark input for the complex barcode examples. |
| `data/license/` | Optional local license files. Set `ASPOSE_BARCODE_NODEJS_LICENSE` to select a file. |
| `output/` | Generated files. Git ignores this directory. |

GitHub Actions runs `npm test` on pushes and pull requests. See the <a href="https://github.com/aspose-barcode/Aspose.BarCode-for-Node.js/blob/master/.github/workflows/ci.yml" target="_blank" rel="noopener noreferrer">CI workflow</a>.
