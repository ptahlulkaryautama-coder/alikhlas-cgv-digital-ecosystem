import { BENDAHARA_CATEGORY_CATALOG, BENDAHARA_PAYMENT_METHODS } from '../data/financeCategoryCatalog.js';

export const BENDAHARA_TEMPLATE_FILENAME = 'Template_Laporan_KAS_JPU_Masjid_Al_Ikhlas.xlsx';

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'];
const FIRST_DATA_ROW = 9;
const LAST_DATA_ROW = 68;
const SUMMARY_START_ROW = 70;

const COLORS = {
  forest: 'FF0C3B28',
  emeraldLight: 'FFEAF4EE',
  emeraldSoft: 'FFF4F9F6',
  goldSoft: 'FFFFF8E8',
  goldBorder: 'FFC6A15B',
  white: 'FFFFFFFF',
  text: 'FF183327',
  muted: 'FF5F7569',
  border: 'FFD2E0D7',
  incomeHeader: 'FF126B3A',
  expenseHeader: 'FF8C6214',
  summaryTotal: 'FFDCEEE3',
};

const THIN_BORDER = {
  top: { style: 'thin', color: { argb: COLORS.border } },
  left: { style: 'thin', color: { argb: COLORS.border } },
  bottom: { style: 'thin', color: { argb: COLORS.border } },
  right: { style: 'thin', color: { argb: COLORS.border } },
};

function parsePeriodParts(period) {
  const match = String(period ?? '').trim().match(/^(\d{4})-(\d{2})$/);
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    if (month >= 1 && month <= 12) {
      return { year, monthIndex: month - 1 };
    }
  }
  return { year: 2027, monthIndex: 0 };
}

function makeUtcDate(year, monthIndex, day) {
  return new Date(Date.UTC(year, monthIndex, day));
}

function formatPeriodLabel(year, monthIndex) {
  return `${MONTHS_SHORT[monthIndex]} ${year}`;
}

function styleLedgerSheet(ws, { title, periodLabel, openingBalance, openingCategory, examples, year, monthIndex }) {
  ws.views = [{ state: 'frozen', ySplit: 6, showGridLines: true }];

  ws.columns = [
    { key: 'spacer', width: 3 },
    { key: 'tanggal', width: 14 },
    { key: 'keterangan', width: 44 },
    { key: 'masuk', width: 16 },
    { key: 'keluar', width: 16 },
    { key: 'saldo', width: 18 },
    { key: 'metode', width: 16 },
    { key: 'kategori', width: 24 },
    { key: 'catatan', width: 28 },
  ];

  // Header banner rows 2-4
  ws.getCell('C2').value = 'DEWAN KEMAKMURAN MASJID AL IKHLAS';
  ws.getCell('C2').font = { name: 'Calibri', size: 13, bold: true, color: { argb: COLORS.forest } };

  ws.getCell('C3').value = 'PERUMAHAN CIPTA GREEN VILLE – BATAM';
  ws.getCell('C3').font = { name: 'Calibri', size: 10, bold: true, color: { argb: COLORS.muted } };

  ws.getCell('C4').value = `${title} (Periode: ${periodLabel})`;
  ws.getCell('C4').font = { name: 'Calibri', size: 11, bold: true, color: { argb: COLORS.text } };

  ws.mergeCells('E2:I4');
  const bankCell = ws.getCell('E2');
  bankCell.value = 'Rekening Resmi Masjid Al Ikhlas Cipta Greenville\nBank Syariah Indonesia (BSI-451) · No. Rek: 1500600069\na.n. Masjid Al Ikhlas CGV · Konfirmasi: Bambang S. (+62 811-170-014)';
  bankCell.alignment = { vertical: 'middle', horizontal: 'left', wrapText: true };
  bankCell.font = { name: 'Calibri', size: 9.5, color: { argb: COLORS.text } };
  bankCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.goldSoft } };
  for (let r = 2; r <= 4; r += 1) {
    for (let c = 5; c <= 9; c += 1) {
      ws.getCell(r, c).border = {
        top: r === 2 ? { style: 'thin', color: { argb: COLORS.goldBorder } } : undefined,
        bottom: r === 4 ? { style: 'thin', color: { argb: COLORS.goldBorder } } : undefined,
        left: c === 5 ? { style: 'medium', color: { argb: COLORS.goldBorder } } : undefined,
        right: c === 9 ? { style: 'thin', color: { argb: COLORS.goldBorder } } : undefined,
      };
    }
  }
  ws.getRow(2).height = 20;
  ws.getRow(3).height = 18;
  ws.getRow(4).height = 20;
  ws.getRow(5).height = 8;

  // Table header row 6
  const headers = ['Tanggal', 'Keterangan', 'Kas Masuk', 'Kas Keluar', 'Saldo', 'Metode', 'Kategori', 'Catatan'];
  const headerRow = ws.getRow(6);
  headerRow.height = 26;
  headers.forEach((label, idx) => {
    const cell = headerRow.getCell(idx + 2);
    cell.value = label;
    const fillColor = idx === 2 ? COLORS.incomeHeader : idx === 3 ? COLORS.expenseHeader : COLORS.forest;
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: fillColor } };
    cell.font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: COLORS.white } };
    cell.alignment = {
      vertical: 'middle',
      horizontal: idx === 1 || idx === 7 ? 'left' : idx >= 2 && idx <= 4 ? 'right' : 'center',
    };
    cell.border = THIN_BORDER;
  });

  ws.getRow(7).height = 6;

  // Row 8: Opening balance
  const openRow = ws.getRow(8);
  openRow.height = 22;
  openRow.getCell(2).value = makeUtcDate(year, monthIndex, 1);
  openRow.getCell(2).numFmt = 'DD-MMM-YY';
  openRow.getCell(2).alignment = { horizontal: 'center', vertical: 'middle' };
  openRow.getCell(3).value = 'Saldo Akhir Periode Bulan Sebelumnya';
  openRow.getCell(3).alignment = { horizontal: 'left', vertical: 'middle' };
  openRow.getCell(6).value = openingBalance;
  openRow.getCell(6).numFmt = '#,##0';
  openRow.getCell(6).alignment = { horizontal: 'right', vertical: 'middle' };
  if (openingCategory) {
    openRow.getCell(8).value = openingCategory;
    openRow.getCell(8).alignment = { horizontal: 'center', vertical: 'middle' };
  }
  for (let c = 2; c <= 9; c += 1) {
    const cell = openRow.getCell(c);
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.emeraldLight } };
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: COLORS.text } };
    cell.border = THIN_BORDER;
  }

  // Transaction rows 9..68
  let runningBalance = openingBalance;
  let totalIncome = 0;
  let totalExpense = 0;
  const methodFormula = `"${BENDAHARA_PAYMENT_METHODS.join(',')}"`;
  const categoryFormula = `'List Kategori'!$B$2:$B$${BENDAHARA_CATEGORY_CATALOG.length + 1}`;

  for (let r = FIRST_DATA_ROW; r <= LAST_DATA_ROW; r += 1) {
    const example = examples[r - FIRST_DATA_ROW] ?? null;
    const row = ws.getRow(r);
    row.height = 20;

    if (example) {
      const masuk = Number(example.masuk || 0);
      const keluar = Number(example.keluar || 0);
      totalIncome += masuk;
      totalExpense += keluar;
      runningBalance = runningBalance + masuk - keluar;

      row.getCell(2).value = makeUtcDate(year, monthIndex, example.day);
      row.getCell(3).value = example.keterangan;
      row.getCell(4).value = masuk > 0 ? masuk : null;
      row.getCell(5).value = keluar > 0 ? keluar : null;
      row.getCell(6).value = {
        formula: `IF((D${r}+E${r})=0,"",F${r - 1}+D${r}-E${r})`,
        result: runningBalance,
      };
      row.getCell(7).value = example.metode;
      row.getCell(8).value = example.kategori;
      row.getCell(9).value = example.catatan;
    } else {
      row.getCell(6).value = {
        formula: `IF((D${r}+E${r})=0,"",F${r - 1}+D${r}-E${r})`,
        result: '',
      };
    }

    row.getCell(2).numFmt = 'DD-MMM-YY';
    row.getCell(2).alignment = { horizontal: 'center', vertical: 'middle' };
    row.getCell(3).alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
    row.getCell(4).numFmt = '#,##0';
    row.getCell(4).alignment = { horizontal: 'right', vertical: 'middle' };
    row.getCell(5).numFmt = '#,##0';
    row.getCell(5).alignment = { horizontal: 'right', vertical: 'middle' };
    row.getCell(6).numFmt = '#,##0';
    row.getCell(6).alignment = { horizontal: 'right', vertical: 'middle' };
    row.getCell(7).alignment = { horizontal: 'center', vertical: 'middle' };
    row.getCell(8).alignment = { horizontal: 'left', vertical: 'middle' };
    row.getCell(9).alignment = { horizontal: 'left', vertical: 'middle' };

    const isZebra = r % 2 === 0;
    for (let c = 2; c <= 9; c += 1) {
      const cell = row.getCell(c);
      cell.font = { name: 'Calibri', size: 10, color: { argb: COLORS.text } };
      if (isZebra) {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.emeraldSoft } };
      }
      cell.border = THIN_BORDER;
    }

    row.getCell(7).dataValidation = {
      type: 'list',
      allowBlank: true,
      formulae: [methodFormula],
      showErrorMessage: false,
    };
    row.getCell(8).dataValidation = {
      type: 'list',
      allowBlank: true,
      formulae: [categoryFormula],
      showErrorMessage: true,
      errorTitle: 'Kategori tidak ada di daftar',
      error: 'Pilih kategori dari dropdown sheet List Kategori.',
    };
  }

  ws.getRow(SUMMARY_START_ROW - 1).height = 8;

  // Summary block rows 70-73 (matches Bendahara summary row labels)
  const totalKas = openingBalance + totalIncome;
  const closingBalance = totalKas - totalExpense;

  const r70 = ws.getRow(SUMMARY_START_ROW);
  r70.height = 22;
  r70.getCell(3).value = 'Total Penerimaan Kas';
  r70.getCell(4).value = { formula: `SUM(D${FIRST_DATA_ROW}:D${LAST_DATA_ROW})`, result: totalIncome };
  r70.getCell(4).numFmt = '#,##0';

  const r71 = ws.getRow(SUMMARY_START_ROW + 1);
  r71.height = 22;
  r71.getCell(3).value = 'Saldo Kas Bulan Lalu';
  r71.getCell(4).value = { formula: 'F8', result: openingBalance };
  r71.getCell(4).numFmt = '#,##0';

  const r72 = ws.getRow(SUMMARY_START_ROW + 2);
  r72.height = 22;
  r72.getCell(3).value = 'Total Kas';
  r72.getCell(4).value = { formula: `D${SUMMARY_START_ROW}+D${SUMMARY_START_ROW + 1}`, result: totalKas };
  r72.getCell(5).value = { formula: `SUM(E${FIRST_DATA_ROW}:E${LAST_DATA_ROW})`, result: totalExpense };
  r72.getCell(6).value = { formula: `D${SUMMARY_START_ROW + 2}-E${SUMMARY_START_ROW + 2}`, result: closingBalance };
  r72.getCell(4).numFmt = '#,##0';
  r72.getCell(5).numFmt = '#,##0';
  r72.getCell(6).numFmt = '#,##0';

  const r73 = ws.getRow(SUMMARY_START_ROW + 3);
  r73.height = 24;
  r73.getCell(3).value = 'Total Saldo Akhir';
  r73.getCell(6).value = { formula: `F${SUMMARY_START_ROW + 2}`, result: closingBalance };
  r73.getCell(6).numFmt = '#,##0';

  [r70, r71, r72, r73].forEach((row, idx) => {
    for (let c = 2; c <= 6; c += 1) {
      const cell = row.getCell(c);
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: idx === 3 ? COLORS.summaryTotal : COLORS.emeraldLight },
      };
      cell.font = {
        name: 'Calibri',
        size: idx === 3 ? 11 : 10,
        bold: true,
        color: { argb: idx === 3 ? COLORS.forest : COLORS.text },
      };
      cell.alignment = {
        vertical: 'middle',
        horizontal: c === 3 ? 'left' : c >= 4 ? 'right' : 'center',
      };
      cell.border = THIN_BORDER;
    }
  });

  ws.autoFilter = 'B6:I6';
}

function buildCategorySheet(workbook) {
  const ws = workbook.addWorksheet('List Kategori');
  ws.views = [{ state: 'frozen', ySplit: 1 }];
  ws.columns = [
    { key: 'no', width: 6 },
    { key: 'nama', width: 26 },
    { key: 'masuk', width: 24 },
    { key: 'keluar', width: 24 },
    { key: 'tujuan', width: 22 },
    { key: 'ket', width: 54 },
  ];

  const headers = ['No', 'Kategori Bendahara', 'Mapping Pemasukan (Sistem)', 'Mapping Pengeluaran (Sistem)', 'Dana/Tujuan Default', 'Keterangan Pemakaian'];
  const headerRow = ws.getRow(1);
  headerRow.height = 26;
  headers.forEach((label, idx) => {
    const cell = headerRow.getCell(idx + 1);
    cell.value = label;
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.forest } };
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: COLORS.white } };
    cell.alignment = { vertical: 'middle', horizontal: idx === 0 ? 'center' : 'left', wrapText: true };
    cell.border = THIN_BORDER;
  });

  BENDAHARA_CATEGORY_CATALOG.forEach((item, idx) => {
    const row = ws.getRow(idx + 2);
    row.height = 24;
    const values = [
      idx + 1,
      item.name,
      item.income.category,
      item.expense.category,
      item.defaultFundPurpose,
      item.description,
    ];
    values.forEach((val, colIdx) => {
      const cell = row.getCell(colIdx + 1);
      cell.value = val;
      cell.font = { name: 'Calibri', size: 10, bold: colIdx === 1, color: { argb: COLORS.text } };
      cell.alignment = { vertical: 'middle', horizontal: colIdx === 0 ? 'center' : 'left', wrapText: true };
      if (idx % 2 === 1) {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.emeraldSoft } };
      }
      cell.border = THIN_BORDER;
    });
  });
}

function buildGuideSheet(workbook) {
  const ws = workbook.addWorksheet('Panduan_Input');
  ws.columns = [
    { key: 'spacer', width: 3 },
    { key: 'no', width: 6 },
    { key: 'judul', width: 28 },
    { key: 'isi', width: 76 },
  ];

  ws.getCell('B2').value = 'PANDUAN PENGISIAN TEMPLATE EXCEL BENDAHARA DKM';
  ws.getCell('B2').font = { name: 'Calibri', size: 13, bold: true, color: { argb: COLORS.forest } };
  ws.getCell('B3').value = 'Masjid Al Ikhlas Cipta Greenville · Terintegrasi dengan Dashboard Admin (/app/keuangan)';
  ws.getCell('B3').font = { name: 'Calibri', size: 10, color: { argb: COLORS.muted } };
  ws.getRow(2).height = 22;
  ws.getRow(3).height = 18;
  ws.getRow(4).height = 10;

  const headerRow = ws.getRow(5);
  headerRow.height = 24;
  ['No', 'Langkah', 'Aturan Pengisian'].forEach((label, idx) => {
    const cell = headerRow.getCell(idx + 2);
    cell.value = label;
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.forest } };
    cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: COLORS.white } };
    cell.alignment = { vertical: 'middle', horizontal: idx === 0 ? 'center' : 'left' };
    cell.border = THIN_BORDER;
  });

  const instructions = [
    ['1', 'Ubah Periode Laporan', 'Edit teks periode di sel C4 pada sheet KM_Kas_Masjid dan JPU_Dana_Sosial (contoh: "Periode: Jan 2027"). Sistem mendeteksi bulan otomatis dari teks ini.'],
    ['2', 'Isi Saldo Awal', 'Masukkan saldo akhir bulan sebelumnya di sel F8 (baris 8 "Saldo Akhir Periode Bulan Sebelumnya").'],
    ['3', 'Timpa / Hapus Baris Contoh', 'Mulai baris 9, silakan timpa atau hapus baris bertanda "Contoh — silakan timpa/hapus" lalu masukkan mutasi sebenarnya. Baris 9–68 sudah berisi rumus saldo berjalan otomatis.'],
    ['4', 'Gunakan Tanggal Kalender Asli', 'Isi kolom Tanggal (B) dengan format tanggal kalender asli (mis. 05-Jan-27). Hindari mengetik teks seperti "Periode-1" atau "Periode Dec" agar grafik saldo harian akurat.'],
    ['5', 'Satu Arah per Baris', 'Untuk setiap baris transaksi, isi salah satu kolom saja: Kas Masuk (D) ATAU Kas Keluar (E). Jangan mengisi keduanya pada baris yang sama.'],
    ['6', 'Pilih Kategori dari Dropdown', 'Klik kolom Kategori (H) dan pilih dari daftar yang tersedia pada sheet List Kategori. Metode pembayaran (G) juga tersedia sebagai dropdown.'],
    ['7', 'Jangan Tempel Foto Bukti di Excel', 'Simpan foto kwitansi/bukti di folder terpisah agar ukuran file .xlsx tetap di bawah batas 5 MB saat diunggah ke dashboard admin.'],
    ['8', 'Upload ke Dashboard Admin', 'Simpan file sebagai .xlsx lalu unggah langsung di menu Keuangan (/app/keuangan). Pilih sheet KM_Kas_Masjid atau JPU_Dana_Sosial, pastikan Selisih = Rp 0, lalu klik Konfirmasi import.'],
  ];

  instructions.forEach(([no, judul, isi], idx) => {
    const row = ws.getRow(6 + idx);
    row.height = 34;
    [no, judul, isi].forEach((val, colIdx) => {
      const cell = row.getCell(colIdx + 2);
      cell.value = val;
      cell.font = { name: 'Calibri', size: 10, bold: colIdx <= 1, color: { argb: COLORS.text } };
      cell.alignment = { vertical: 'middle', horizontal: colIdx === 0 ? 'center' : 'left', wrapText: true };
      if (idx % 2 === 1) {
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.emeraldSoft } };
      }
      cell.border = THIN_BORDER;
    });
  });
}

export async function buildBendaharaTemplateWorkbook({ period = '2027-01', includeExamples = true } = {}) {
  const { default: ExcelJS } = await import('exceljs');
  const { year, monthIndex } = parsePeriodParts(period);
  const periodLabel = formatPeriodLabel(year, monthIndex);

  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'DKM Masjid Al Ikhlas Cipta Greenville';
  workbook.created = new Date();
  workbook.modified = new Date();

  const kmExamples = includeExamples ? [
    { day: 1, keterangan: 'Infaq Operasional Masjid - Pengurus DKM', masuk: 500000, keluar: 0, metode: 'Tunai', kategori: 'Operasional', catatan: 'Contoh — silakan timpa/hapus' },
    { day: 2, keterangan: 'Infaq Jumat Pekan 1', masuk: 1800000, keluar: 0, metode: 'Tunai', kategori: 'Infaq Jumat', catatan: 'Contoh — silakan timpa/hapus' },
    { day: 2, keterangan: 'Bisyaroh Khotib Jumat Pekan 1', masuk: 0, keluar: 300000, metode: 'Tunai', kategori: 'Bisyaroh Khotib Jumat', catatan: 'Contoh — silakan timpa/hapus' },
    { day: 5, keterangan: 'Pembayaran Listrik & Wifi Masjid', masuk: 0, keluar: 1500000, metode: 'Transfer BSI', kategori: 'Operasional', catatan: 'Contoh — silakan timpa/hapus' },
  ] : [];

  const jpuExamples = includeExamples ? [
    { day: 2, keterangan: 'Donasi JPU - Mandeville 9', masuk: 300000, keluar: 0, metode: 'Transfer BSI', kategori: 'JPU', catatan: 'Contoh — silakan timpa/hapus' },
    { day: 2, keterangan: 'Pembayaran Jumat Berkah', masuk: 0, keluar: 750000, metode: 'Tunai', kategori: 'JPU', catatan: 'Contoh — silakan timpa/hapus' },
    { day: 2, keterangan: 'Pemberian Santunan Jumat Peduli Umat', masuk: 0, keluar: 500000, metode: 'Tunai', kategori: 'JPU', catatan: 'Contoh — silakan timpa/hapus' },
  ] : [];

  const kmSheet = workbook.addWorksheet('KM_Kas_Masjid');
  styleLedgerSheet(kmSheet, {
    title: 'Laporan Keuangan KAS MASJID',
    periodLabel,
    openingBalance: includeExamples ? 11449108 : 0,
    openingCategory: '',
    examples: kmExamples,
    year,
    monthIndex,
  });

  const jpuSheet = workbook.addWorksheet('JPU_Dana_Sosial');
  styleLedgerSheet(jpuSheet, {
    title: 'Laporan Keuangan JUMAT PEDULI UMAT (JPU)',
    periodLabel,
    openingBalance: includeExamples ? 4150000 : 0,
    openingCategory: 'JPU',
    examples: jpuExamples,
    year,
    monthIndex,
  });

  buildCategorySheet(workbook);
  buildGuideSheet(workbook);

  return workbook;
}

export async function downloadBendaharaFinanceTemplate(options = {}) {
  const workbook = await buildBendaharaTemplateWorkbook(options);
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = BENDAHARA_TEMPLATE_FILENAME;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
