import { findFinanceCategory, mapBendaharaCategory } from '../data/financeCategoryCatalog.js';

const REQUIRED_HEADERS = [
  'Tanggal', 'Jenis', 'Kategori', 'Subkategori', 'Dana/Tujuan', 'Kode Santri', 'Keterangan Publik',
  'Metode', 'Nominal (Rp)', 'Referensi Eksternal', 'Status', 'Catatan Internal',
];

const BENDAHARA_REQUIRED_HEADERS = ['tanggal', 'keterangan', 'kas masuk', 'kas keluar'];

const ALLOWED_DIRECTIONS = new Map([
  ['pemasukan', 'income'],
  ['pengeluaran', 'expense'],
]);

const MONTH_MAP = new Map([
  ['jan', 1], ['januari', 1], ['january', 1],
  ['feb', 2], ['februari', 2], ['february', 2],
  ['mar', 3], ['maret', 3], ['march', 3],
  ['apr', 4], ['april', 4],
  ['mei', 5], ['may', 5],
  ['jun', 6], ['juni', 6], ['june', 6],
  ['jul', 7], ['juli', 7], ['july', 7],
  ['agu', 8], ['agt', 8], ['aug', 8], ['agustus', 8], ['august', 8],
  ['sep', 9], ['sept', 9], ['september', 9],
  ['okt', 10], ['oct', 10], ['oktober', 10], ['october', 10],
  ['nov', 11], ['november', 11],
  ['des', 12], ['dec', 12], ['desember', 12], ['december', 12],
]);

const normalize = (value) => String(value ?? '').trim();

function readCell(cell) {
  const value = cell?.value;
  if (value && typeof value === 'object') {
    if ('result' in value) return value.result;
    if ('richText' in value && Array.isArray(value.richText)) {
      return value.richText.map((part) => part?.text ?? '').join('');
    }
    if ('text' in value) return value.text;
  }
  return value;
}

function excelDateToIso(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    const utc = Date.UTC(1899, 11, 30) + Math.round(value) * 86400000;
    return new Date(utc).toISOString().slice(0, 10);
  }
  const text = normalize(value);
  if (!text) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;

  const numericMatch = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (numericMatch) {
    const [, day, month, year] = numericMatch;
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }

  const alphaMatch = text.match(/^(\d{1,2})[\s/-]+([A-Za-z]+)[\s/-]+(\d{2,4})$/);
  if (alphaMatch) {
    const [, rawDay, rawMonth, rawYear] = alphaMatch;
    const month = MONTH_MAP.get(rawMonth.toLowerCase());
    if (!month) return '';
    const year = rawYear.length === 2 ? `20${rawYear}` : rawYear;
    const day = rawDay.padStart(2, '0');
    const monthStr = String(month).padStart(2, '0');
    const candidate = new Date(Date.UTC(Number(year), month - 1, Number(rawDay)));
    if (
      candidate.getUTCFullYear() === Number(year) &&
      candidate.getUTCMonth() === month - 1 &&
      candidate.getUTCDate() === Number(rawDay)
    ) {
      return `${year}-${monthStr}-${day}`;
    }
  }
  return '';
}

function parseAmount(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : Number.NaN;
  const raw = normalize(value).replace(/rp\.?/gi, '').replace(/\s+/g, '');
  if (!raw || raw === '-' || raw === '—') return Number.NaN;

  let cleaned = raw;
  const hasComma = cleaned.includes(',');
  const hasDot = cleaned.includes('.');

  if (hasComma && hasDot) {
    if (cleaned.lastIndexOf(',') > cleaned.lastIndexOf('.')) {
      cleaned = cleaned.replace(/\./g, '').replace(',', '.');
    } else {
      cleaned = cleaned.replace(/,/g, '');
    }
  } else if (hasComma) {
    if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(cleaned)) {
      cleaned = cleaned.replace(/,/g, '');
    } else {
      cleaned = cleaned.replace(',', '.');
    }
  } else if (hasDot) {
    if (/^-?\d{1,3}(\.\d{3})+$/.test(cleaned)) {
      cleaned = cleaned.replace(/\./g, '');
    }
  }

  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

function lastDayOfPeriod(periodIso) {
  const match = String(periodIso ?? '').match(/^(\d{4})-(\d{2})$/);
  if (!match) return '';
  const year = Number(match[1]);
  const month = Number(match[2]);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return `${match[1]}-${match[2]}-${String(lastDay).padStart(2, '0')}`;
}

function detectPeriodFromHeaderRows(worksheet) {
  for (let rowNumber = 1; rowNumber <= Math.min(worksheet.rowCount, 7); rowNumber += 1) {
    const row = worksheet.getRow(rowNumber);
    for (let col = 1; col <= Math.min(row.cellCount, 12); col += 1) {
      const text = normalize(readCell(row.getCell(col)));
      if (!text) continue;

      const isoMatch = text.match(/periode\s*:?\s*(\d{4})-(\d{2})/i);
      if (isoMatch) return `${isoMatch[1]}-${isoMatch[2]}`;

      const namedMatch = text.match(/periode\s*:?\s*([A-Za-z]+|\d{1,2})[\s/-]+(\d{4})/i);
      if (namedMatch) {
        const token = namedMatch[1].toLowerCase();
        const year = namedMatch[2];
        const month = /^\d{1,2}$/.test(token) ? Number(token) : MONTH_MAP.get(token);
        if (month && month >= 1 && month <= 12) {
          return `${year}-${String(month).padStart(2, '0')}`;
        }
      }
    }
  }
  return '';
}

function isJpuWorksheet(worksheet) {
  if (/jpu/i.test(worksheet.name)) return true;
  for (let rowNumber = 1; rowNumber <= Math.min(worksheet.rowCount, 5); rowNumber += 1) {
    const row = worksheet.getRow(rowNumber);
    for (let col = 1; col <= Math.min(row.cellCount, 10); col += 1) {
      const text = normalize(readCell(row.getCell(col)));
      if (/jumat\s+peduli\s+umat|\bjpu\b/i.test(text)) return true;
    }
  }
  return false;
}

function findBendaharaHeaderRow(worksheet) {
  for (let rowNumber = 1; rowNumber <= Math.min(worksheet.rowCount, 25); rowNumber += 1) {
    const values = [];
    const row = worksheet.getRow(rowNumber);
    row.eachCell((cell) => {
      const text = normalize(readCell(cell)).toLowerCase();
      if (text) values.push(text);
    });
    if (BENDAHARA_REQUIRED_HEADERS.every((header) => values.includes(header))) {
      return rowNumber;
    }
  }
  return 0;
}

function discoverBendaharaSheets(workbook) {
  const sheets = [];
  for (const worksheet of workbook.worksheets) {
    const headerRowNumber = findBendaharaHeaderRow(worksheet);
    if (!headerRowNumber) continue;
    const isJpu = isJpuWorksheet(worksheet);
    sheets.push({
      name: worksheet.name,
      headerRowNumber,
      isJpu,
      label: isJpu ? 'Dana Sosial JPU' : 'Kas Masjid',
    });
  }
  return sheets;
}

function inferPaymentMethod(explicitMethod, description) {
  const trimmed = normalize(explicitMethod);
  if (trimmed) return trimmed;
  if (/qris/i.test(description)) return 'QRIS';
  if (/admin\s*bank/i.test(description)) return 'Auto-Debet Bank';
  if (/transfer|bsi/i.test(description)) return 'Transfer BSI';
  return 'Tunai';
}

function parseBendaharaWorksheet(worksheet, sheetMeta, availableSheets, options = {}) {
  const maskJpuDonors = options.maskJpuDonors ?? true;
  const headerMap = new Map();
  worksheet.getRow(sheetMeta.headerRowNumber).eachCell((cell, columnNumber) => {
    const key = normalize(readCell(cell)).toLowerCase();
    if (key) headerMap.set(key, columnNumber);
  });

  const colTanggal = headerMap.get('tanggal');
  const colKeterangan = headerMap.get('keterangan');
  const colMasuk = headerMap.get('kas masuk');
  const colKeluar = headerMap.get('kas keluar');
  const colSaldo = headerMap.get('saldo');
  const colMetode = headerMap.get('metode');
  const colKategori = headerMap.get('kategori');
  const colCatatan = headerMap.get('catatan');

  let detectedPeriod = detectPeriodFromHeaderRows(worksheet);
  let detectedOpeningBalance = null;
  let detectedClosingBalance = null;
  let summaryStartRow = 0;

  const rawEntries = [];
  const periodCounts = new Map();

  for (let rowNumber = sheetMeta.headerRowNumber + 1; rowNumber <= worksheet.rowCount; rowNumber += 1) {
    const row = worksheet.getRow(rowNumber);
    const rawDate = colTanggal ? readCell(row.getCell(colTanggal)) : null;
    const rawDateText = normalize(rawDate);
    const rawDescription = colKeterangan ? normalize(readCell(row.getCell(colKeterangan))) : '';
    const rawMasuk = colMasuk ? readCell(row.getCell(colMasuk)) : null;
    const rawKeluar = colKeluar ? readCell(row.getCell(colKeluar)) : null;
    const rawSaldo = colSaldo ? readCell(row.getCell(colSaldo)) : null;
    const rawMetode = colMetode ? normalize(readCell(row.getCell(colMetode))) : '';
    const rawKategori = colKategori ? normalize(readCell(row.getCell(colKategori))) : '';
    const rawCatatan = colCatatan ? normalize(readCell(row.getCell(colCatatan))) : '';

    if (/^(total\s+(penerimaan|kas|saldo)|saldo\s+kas\s+bulan\s+lalu)/i.test(rawDescription)) {
      summaryStartRow = rowNumber;
      break;
    }

    const masukNum = parseAmount(rawMasuk);
    const keluarNum = parseAmount(rawKeluar);
    const hasMasuk = Number.isFinite(masukNum) && masukNum > 0;
    const hasKeluar = Number.isFinite(keluarNum) && keluarNum > 0;

    if (!rawDateText && !rawDescription && !hasMasuk && !hasKeluar && !rawKategori) {
      continue;
    }

    if (/saldo\s*(awal|akhir\s+periode|bulan\s+lalu)/i.test(rawDescription) && !hasMasuk && !hasKeluar) {
      const openingNum = parseAmount(rawSaldo);
      if (Number.isFinite(openingNum) && openingNum >= 0) {
        detectedOpeningBalance = openingNum;
      }
      continue;
    }

    if (!rawDescription && !hasMasuk && !hasKeluar) {
      continue;
    }

    const isoDate = excelDateToIso(rawDate);
    if (isoDate) {
      const ym = isoDate.slice(0, 7);
      periodCounts.set(ym, (periodCounts.get(ym) ?? 0) + 1);
    }

    rawEntries.push({
      rowNumber,
      rawDate,
      rawDateText,
      isoDate,
      rawDescription,
      masukNum,
      keluarNum,
      hasMasuk,
      hasKeluar,
      rawMetode,
      rawKategori,
      rawCatatan,
    });
  }

  if (!detectedPeriod && periodCounts.size > 0) {
    detectedPeriod = [...periodCounts.entries()].sort((a, b) => b[1] - a[1])[0][0];
  }

  const scanStart = summaryStartRow || Math.max(sheetMeta.headerRowNumber + 1, worksheet.rowCount - 20);
  for (let rowNumber = scanStart; rowNumber <= worksheet.rowCount; rowNumber += 1) {
    const row = worksheet.getRow(rowNumber);
    const label = colKeterangan ? normalize(readCell(row.getCell(colKeterangan))) : '';
    if (!colSaldo) continue;
    const saldoValue = parseAmount(readCell(row.getCell(colSaldo)));
    if (/total\s+saldo\s+akhir/i.test(label) && Number.isFinite(saldoValue) && saldoValue >= 0) {
      detectedClosingBalance = saldoValue;
      break;
    }
    if (/total\s+kas/i.test(label) && Number.isFinite(saldoValue) && saldoValue >= 0 && detectedClosingBalance === null) {
      detectedClosingBalance = saldoValue;
    }
  }

  const rows = [];
  const errors = [];
  const warnings = [];
  let lastValidDateInPeriod = '';

  for (const entry of rawEntries) {
    const rowErrors = [];
    const rowWarnings = [];
    let transactionDate = entry.isoDate;

    if (transactionDate && (!detectedPeriod || transactionDate.slice(0, 7) === detectedPeriod)) {
      lastValidDateInPeriod = transactionDate;
    } else if (!transactionDate && /^periode/i.test(entry.rawDateText)) {
      const mentionsMonthOrEnd = /akhir|jan|feb|mar|apr|mei|may|jun|jul|agu|agt|aug|sep|okt|oct|nov|des|dec/i.test(entry.rawDateText);
      const fallbackDate = mentionsMonthOrEnd
        ? (lastDayOfPeriod(detectedPeriod) || lastValidDateInPeriod)
        : (lastValidDateInPeriod || (detectedPeriod ? `${detectedPeriod}-01` : ''));
      if (fallbackDate) {
        transactionDate = fallbackDate;
        const msg = `Tanggal "${entry.rawDateText}" disesuaikan otomatis ke ${transactionDate}; disarankan memakai tanggal kalender asli.`;
        rowWarnings.push(msg);
        warnings.push({ rowNumber: entry.rowNumber, message: msg });
      }
    }

    if (!transactionDate) rowErrors.push('Tanggal tidak valid');

    let direction = '';
    let amount = 0;
    if (entry.hasMasuk && entry.hasKeluar) {
      rowErrors.push('Isi salah satu: Kas Masuk atau Kas Keluar saja');
    } else if (entry.hasMasuk) {
      direction = 'income';
      amount = entry.masukNum;
    } else if (entry.hasKeluar) {
      direction = 'expense';
      amount = entry.keluarNum;
    } else {
      rowErrors.push('Nominal harus lebih dari 0');
    }

    const mappedCategory = direction
      ? mapBendaharaCategory(entry.rawKategori, direction, entry.rawDescription, { isJpuSheet: sheetMeta.isJpu })
      : null;

    if (direction && !mappedCategory) {
      rowErrors.push('Kategori tidak sesuai standar');
    }

    const shouldMask = sheetMeta.isJpu && maskJpuDonors && direction === 'income' && Boolean(entry.rawDescription);
    const publicDescription = shouldMask ? 'Donasi JPU · Warga CGV' : entry.rawDescription;
    const internalParts = [];
    if (shouldMask) internalParts.push(`Donatur asli (internal): ${entry.rawDescription}`);
    if (entry.rawCatatan) internalParts.push(entry.rawCatatan);
    const internalNote = internalParts.join(' | ');

    const parsed = {
      rowNumber: entry.rowNumber,
      transactionDate,
      direction,
      category: mappedCategory?.category ?? entry.rawKategori,
      subcategory: mappedCategory?.subcategory ?? '',
      fundPurpose: mappedCategory?.fundPurpose ?? '',
      originalCategory: mappedCategory?.originalCategory ?? (entry.rawKategori || (sheetMeta.isJpu ? 'JPU' : '')),
      studentCode: '',
      publicDescription,
      paymentMethod: inferPaymentMethod(entry.rawMetode, entry.rawDescription),
      amount: Number.isFinite(amount) ? amount : 0,
      externalReference: '',
      recordStatus: 'Draft',
      internalNote,
      warnings: rowWarnings,
      errors: rowErrors,
    };

    rows.push(parsed);
    if (rowErrors.length) errors.push({ rowNumber: entry.rowNumber, messages: rowErrors });
  }

  if (!rows.length) throw new Error('Tidak ada transaksi yang ditemukan di file.');

  const validRows = rows.filter((row) => row.errors.length === 0);
  return {
    format: 'bendahara_ledger',
    sheetName: worksheet.name,
    isJpuSheet: sheetMeta.isJpu,
    availableSheets,
    detectedPeriod,
    detectedOpeningBalance,
    detectedClosingBalance,
    warnings,
    rows,
    errors,
    validRows,
    totalIncome: validRows.filter((row) => row.direction === 'income').reduce((sum, row) => sum + row.amount, 0),
    totalExpense: validRows.filter((row) => row.direction === 'expense').reduce((sum, row) => sum + row.amount, 0),
  };
}

function findHeaderRow(worksheet) {
  for (let rowNumber = 1; rowNumber <= Math.min(worksheet.rowCount, 30); rowNumber += 1) {
    const values = worksheet.getRow(rowNumber).values.slice(1).map(normalize);
    if (REQUIRED_HEADERS.every((header) => values.includes(header))) return rowNumber;
  }
  return 0;
}

export async function parseFinanceWorkbook(file, scope, options = {}) {
  if (!file || !/\.xlsx$/i.test(file.name)) throw new Error('Pilih file Excel dengan ekstensi .xlsx.');
  if (file.size > 5 * 1024 * 1024) throw new Error('Ukuran file maksimal 5 MB.');

  const { default: ExcelJS } = await import('exceljs');
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(new Uint8Array(await file.arrayBuffer()));

  if (scope === 'dkm' && options.sheetName !== 'Import_Transaksi') {
    const bendaharaSheets = discoverBendaharaSheets(workbook);
    if (bendaharaSheets.length > 0) {
      const targetMeta =
        bendaharaSheets.find((item) => item.name === options.sheetName) ??
        bendaharaSheets.find((item) => !item.isJpu) ??
        bendaharaSheets[0];
      const targetWorksheet = workbook.getWorksheet(targetMeta.name);
      return parseBendaharaWorksheet(targetWorksheet, targetMeta, bendaharaSheets, options);
    }
  }

  const worksheet = workbook.getWorksheet('Import_Transaksi') ?? workbook.worksheets[0];
  if (!worksheet) throw new Error('Workbook tidak memiliki sheet yang dapat dibaca.');

  const headerRowNumber = findHeaderRow(worksheet);
  if (!headerRowNumber) {
    throw new Error(
      scope === 'dkm'
        ? 'Kolom standar tidak ditemukan. Gunakan Template Excel Bendahara (KM_Kas_Masjid / JPU_Dana_Sosial) atau sheet Import_Transaksi.'
        : 'Kolom standar tidak ditemukan. Gunakan sheet Import_Transaksi dari template resmi.'
    );
  }

  const headers = new Map();
  worksheet.getRow(headerRowNumber).eachCell((cell, columnNumber) => headers.set(normalize(readCell(cell)), columnNumber));
  const rows = [];
  const errors = [];

  for (let rowNumber = headerRowNumber + 1; rowNumber <= worksheet.rowCount; rowNumber += 1) {
    const row = worksheet.getRow(rowNumber);
    const raw = Object.fromEntries(REQUIRED_HEADERS.map((header) => [header, readCell(row.getCell(headers.get(header)))]));
    if (REQUIRED_HEADERS.every((header) => normalize(raw[header]) === '')) continue;

    const direction = ALLOWED_DIRECTIONS.get(normalize(raw.Jenis).toLowerCase()) ?? '';
    const transactionDate = excelDateToIso(raw.Tanggal);
    const amount = parseAmount(raw['Nominal (Rp)']);
    const category = normalize(raw.Kategori);
    const subcategory = normalize(raw.Subkategori);
    const fundPurpose = normalize(raw['Dana/Tujuan']);
    const studentCode = normalize(raw['Kode Santri']);
    const categoryRule = direction && category ? findFinanceCategory(scope, direction, category) : null;
    const rowErrors = [];
    if (!transactionDate) rowErrors.push('Tanggal tidak valid');
    if (!direction) rowErrors.push('Jenis harus Pemasukan/Pengeluaran');
    if (!category) rowErrors.push('Kategori wajib');
    else if (!categoryRule) {
      const otherScope = scope === 'tpq' ? 'dkm' : 'tpq';
      const belongsToOtherScope = findFinanceCategory(otherScope, direction, category);
      if (belongsToOtherScope) {
        rowErrors.push(scope === 'dkm'
          ? 'Kategori TPQ terdeteksi; unggah file melalui menu TPQ & Pendidikan'
          : 'Kategori DKM terdeteksi; unggah file melalui menu Keuangan DKM');
      } else {
        rowErrors.push('Kategori tidak sesuai standar');
      }
    }
    if (!subcategory) rowErrors.push('Subkategori wajib');
    if (!fundPurpose) rowErrors.push('Dana/Tujuan wajib');
    if (!Number.isFinite(amount) || amount <= 0) rowErrors.push('Nominal harus lebih dari 0');
    if (scope === 'dkm' && studentCode) rowErrors.push('Kode Santri hanya boleh digunakan pada laporan TPQ');
    if (categoryRule?.studentCodeRequired && !studentCode) rowErrors.push(`Kode Santri wajib untuk ${categoryRule.category}`);

    const parsed = {
      rowNumber,
      transactionDate,
      direction,
      category,
      subcategory,
      fundPurpose,
      originalCategory: category,
      studentCode: scope === 'tpq' ? studentCode : '',
      publicDescription: normalize(raw['Keterangan Publik']),
      paymentMethod: normalize(raw.Metode),
      amount: Number.isFinite(amount) ? amount : 0,
      externalReference: normalize(raw['Referensi Eksternal']),
      recordStatus: normalize(raw.Status) || 'Draft',
      internalNote: normalize(raw['Catatan Internal']),
      warnings: [],
      errors: rowErrors,
    };
    rows.push(parsed);
    if (rowErrors.length) errors.push({ rowNumber, messages: rowErrors });
  }

  const refs = rows.map((row) => row.externalReference).filter(Boolean);
  const duplicates = new Set(refs.filter((ref, index) => refs.indexOf(ref) !== index));
  rows.forEach((row) => {
    if (row.externalReference && duplicates.has(row.externalReference)) {
      row.errors.push('Referensi duplikat dalam file');
      errors.push({ rowNumber: row.rowNumber, messages: ['Referensi duplikat dalam file'] });
    }
  });
  if (!rows.length) throw new Error('Tidak ada transaksi yang ditemukan di file.');

  const validRows = rows.filter((row) => row.errors.length === 0);
  return {
    format: 'standard_template',
    sheetName: worksheet.name,
    isJpuSheet: false,
    availableSheets: [],
    detectedPeriod: '',
    detectedOpeningBalance: null,
    detectedClosingBalance: null,
    warnings: [],
    rows,
    errors,
    validRows,
    totalIncome: validRows.filter((row) => row.direction === 'income').reduce((sum, row) => sum + row.amount, 0),
    totalExpense: validRows.filter((row) => row.direction === 'expense').reduce((sum, row) => sum + row.amount, 0),
  };
}

export async function sha256File(file) {
  const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}
