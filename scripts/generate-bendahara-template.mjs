import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BENDAHARA_TEMPLATE_FILENAME,
  buildBendaharaTemplateWorkbook,
} from '../src/services/financeBendaharaTemplate.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(__dirname, '..', 'public', 'templates', BENDAHARA_TEMPLATE_FILENAME);

await mkdir(dirname(outputPath), { recursive: true });
const workbook = await buildBendaharaTemplateWorkbook({ period: '2027-01', includeExamples: true });
const buffer = await workbook.xlsx.writeBuffer();
await writeFile(outputPath, Buffer.from(buffer));

console.log(`Generated ${outputPath} (${buffer.byteLength} bytes)`);
