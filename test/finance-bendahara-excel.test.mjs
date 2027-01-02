import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import test from 'node:test';
import ExcelJS from 'exceljs';
import {
  FINANCE_CATEGORY_CATALOG,
  findFinanceCategory,
  mapBendaharaCategory,
} from '../src/data/financeCategoryCatalog.js';
import {
  BENDAHARA_TEMPLATE_FILENAME,
  buildBendaharaTemplateWorkbook,
} from '../src/services/financeBendaharaTemplate.js';
import { parseFinanceWorkbook } from '../src/services/financeImportParser.js';
import { reconcileFinance } from '../src/services/financeReconciliation.js';

function makeFileLike(buffer, name = 'test.xlsx', size = buffer.byteLength) {
  return {
    name,
    size,
    async arrayBuffer() {
      return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
    },
  };
}

test('generated Bendahara template parses cleanly for both KM and JPU sheets with zero difference', async () => {
  const workbook = await buildBendaharaTemplateWorkbook({ period: '2027-01', includeExamples: true });
  const rawBuffer = Buffer.from(await workbook.xlsx.writeBuffer());
  const file = makeFileLike(rawBuffer, BENDAHARA_TEMPLATE_FILENAME);

  const km = await parseFinanceWorkbook(file, 'dkm');
  assert.equal(km.format, 'bendahara_ledger');
  assert.equal(km.sheetName, 'KM_Kas_Masjid');
  assert.equal(km.isJpuSheet, false);
  assert.equal(km.detectedPeriod, '2027-01');
  assert.equal(km.availableSheets.length, 2);
  assert.equal(km.errors.length, 0);
  assert.equal(km.validRows.length, 4);
  assert.equal(km.detectedOpeningBalance, 11449108);
  assert.equal(km.totalIncome, 2300000);
  assert.equal(km.totalExpense, 1800000);
  assert.equal(km.detectedClosingBalance, 11949108);

  for (const row of km.validRows) {
    assert.equal(row.recordStatus, 'Draft');
    assert.ok(row.transactionDate.startsWith('2027-01-'));
    assert.ok(findFinanceCategory('dkm', row.direction, row.category), `Invalid DKM category: ${row.category}`);
  }
  const kmUtilityRow = km.validRows.find((r) => /Listrik/i.test(r.publicDescription));
  assert.equal(kmUtilityRow.category, 'Listrik dan Utilitas');

  const kmRec = reconcileFinance({
    openingBalance: km.detectedOpeningBalance,
    rows: km.rows,
    expectedClosingBalance: km.detectedClosingBalance,
  });
  assert.equal(kmRec.difference, 0);
  assert.equal(kmRec.isReconciled, true);

  const jpu = await parseFinanceWorkbook(file, 'dkm', { sheetName: 'JPU_Dana_Sosial', maskJpuDonors: true });
  assert.equal(jpu.format, 'bendahara_ledger');
  assert.equal(jpu.sheetName, 'JPU_Dana_Sosial');
  assert.equal(jpu.isJpuSheet, true);
  assert.equal(jpu.errors.length, 0);
  assert.equal(jpu.validRows.length, 3);
  assert.equal(jpu.detectedOpeningBalance, 4150000);
  assert.equal(jpu.totalIncome, 300000);
  assert.equal(jpu.totalExpense, 1250000);
  assert.equal(jpu.detectedClosingBalance, 3200000);

  const donorRow = jpu.validRows.find((r) => r.direction === 'income');
  assert.equal(donorRow.publicDescription, 'Donasi JPU · Warga CGV');
  assert.match(donorRow.internalNote, /Mandeville 9/);

  const jpuRec = reconcileFinance({
    openingBalance: jpu.detectedOpeningBalance,
    rows: jpu.rows,
    expectedClosingBalance: jpu.detectedClosingBalance,
  });
  assert.equal(jpuRec.difference, 0);
  assert.equal(jpuRec.isReconciled, true);
});

test('static Bendahara template file exists in public/templates and stays under 5 MB', async () => {
  const filePath = resolve('public/templates', BENDAHARA_TEMPLATE_FILENAME);
  const info = await stat(filePath);
  assert.ok(info.size > 0 && info.size < 5 * 1024 * 1024);

  const buffer = await readFile(filePath);
  const file = makeFileLike(buffer, BENDAHARA_TEMPLATE_FILENAME, info.size);
  const km = await parseFinanceWorkbook(file, 'dkm');
  assert.equal(km.errors.length, 0);
  assert.equal(reconcileFinance({
    openingBalance: km.detectedOpeningBalance,
    rows: km.rows,
    expectedClosingBalance: km.detectedClosingBalance,
  }).difference, 0);
});

test('Bendahara parser handles DD-MMM-YY dates, Periode labels, category mapping, and JPU masking toggle', async () => {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('KM_Des');
  ws.getCell('C4').value = 'Laporan Keuangan KAS MASJID (Periode: Dec 2026)';
  ws.getRow(6).values = [null, 'Tanggal', 'Keterangan', 'Kas Masuk', 'Kas Keluar', 'Saldo', 'X', 'Kategori', 'Catatan'];
  ws.getRow(8).values = [null, '01-Dec-26', 'Saldo Akhir Periode November 2026', null, null, 1000000, null, null, null];
  ws.getRow(9).values = [null, '04-Dec-26', 'Pembayaran Listrik, Wifi', null, 200000, 800000, null, 'Operasional', null];
  ws.getRow(10).values = [null, 'Periode-1', 'Infaq via QRIS (akumulasi)', 150000, null, 950000, null, 'Operasional', null];
  ws.getRow(11).values = [null, 'Periode Dec', 'ADMIN BANK', null, 50000, 900000, null, 'Admin Bank', null];
  ws.getRow(12).values = [null, null, 'Total Penerimaan Kas', 150000, null, null, null, null, null];
  ws.getRow(13).values = [null, null, 'Total Saldo Akhir', null, null, 900000, null, null, null];

  const jpuWs = wb.addWorksheet('JPU_Des');
  jpuWs.getCell('C4').value = 'Laporan Keuangan JPU (Periode: Des 2026)';
  jpuWs.getRow(6).values = [null, 'Tanggal', 'Keterangan', 'Kas Masuk', 'Kas Keluar', 'Saldo', 'X', 'Kategori'];
  jpuWs.getRow(8).values = [null, '01-Dec-26', 'Saldo Akhir Periode November 2026', null, null, 500000, null, 'JPU'];
  jpuWs.getRow(9).values = [null, '03-Dec-26', 'Canyon 16', 300000, null, 800000, null, 'JPU'];
  jpuWs.getRow(10).values = [null, null, 'Total Saldo Akhir', null, null, 800000, null, null];

  const buffer = Buffer.from(await wb.xlsx.writeBuffer());
  const file = makeFileLike(buffer, 'bendahara_des.xlsx');

  const km = await parseFinanceWorkbook(file, 'dkm');
  assert.equal(km.detectedPeriod, '2026-12');
  assert.equal(km.validRows.length, 3);
  assert.equal(km.errors.length, 0);
  assert.equal(km.warnings.length, 2);
  assert.equal(km.validRows[0].category, 'Listrik dan Utilitas');
  assert.equal(km.validRows[1].transactionDate, '2026-12-04');
  assert.equal(km.validRows[1].paymentMethod, 'QRIS');
  assert.equal(km.validRows[2].transactionDate, '2026-12-31');
  assert.equal(km.validRows[2].category, 'Administrasi');
  assert.equal(km.detectedClosingBalance, 900000);

  const jpuUnmasked = await parseFinanceWorkbook(file, 'dkm', { sheetName: 'JPU_Des', maskJpuDonors: false });
  assert.equal(jpuUnmasked.validRows[0].publicDescription, 'Canyon 16');
  assert.equal(jpuUnmasked.validRows[0].internalNote, '');

  const mapped = mapBendaharaCategory('Taklim / Kajian', 'income', 'Infaq Kajian');
  assert.ok(FINANCE_CATEGORY_CATALOG.dkm.income.some((item) => item.category === mapped.category));
});

test('legacy Import_Transaksi 12-column template remains compatible for DKM and TPQ', async () => {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('Import_Transaksi');
  ws.getRow(1).values = [
    null, 'Tanggal', 'Jenis', 'Kategori', 'Subkategori', 'Dana/Tujuan', 'Kode Santri',
    'Keterangan Publik', 'Metode', 'Nominal (Rp)', 'Referensi Eksternal', 'Status', 'Catatan Internal',
  ];
  ws.getRow(2).values = [
    null, '2027-01-05', 'Pemasukan', 'SPP', 'SPP Januari', 'Operasional TPQ', '',
    'SPP santri', 'Tunai', 100000, 'REF-1', 'Draft', '',
  ];

  const buffer = Buffer.from(await wb.xlsx.writeBuffer());
  const file = makeFileLike(buffer, 'legacy.xlsx');

  const tpqParsed = await parseFinanceWorkbook(file, 'tpq');
  assert.equal(tpqParsed.format, 'standard_template');
  assert.equal(tpqParsed.errors.length, 1);
  assert.match(tpqParsed.errors[0].messages.join('; '), /Kode Santri wajib/);

  const dkmWrongScope = await parseFinanceWorkbook(file, 'dkm');
  assert.equal(dkmWrongScope.format, 'standard_template');
  assert.match(dkmWrongScope.errors[0].messages.join('; '), /Kategori TPQ terdeteksi; unggah file melalui menu TPQ & Pendidikan/);
});
