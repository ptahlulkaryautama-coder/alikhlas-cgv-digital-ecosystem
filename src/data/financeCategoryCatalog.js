const entry = (category, options = {}) => Object.freeze({
  category,
  studentCodeRequired: false,
  defaultFundPurpose: '',
  suggestedSubcategories: [],
  ...options,
});

export const FINANCE_CATEGORY_CATALOG = Object.freeze({
  dkm: Object.freeze({
    income: Object.freeze([
      entry('Infaq', { suggestedSubcategories: ['Infaq Operasional', 'Infaq Sosial', 'Infaq Kamis', 'Infaq Jumat', 'Kotak Jumat', 'Kotak Masjid', 'Transfer Rekening', 'QRIS Masjid', 'Operasional', 'Pembangunan', 'Renovasi', 'Ramadan', 'Idulfitri', 'Iduladha', 'Santunan', 'Kegiatan', 'Khusus Lainnya'] }),
      entry('Sedekah'), entry('Donasi'), entry('Zakat', { defaultFundPurpose: 'Dana Zakat' }),
      entry('Fidyah', { defaultFundPurpose: 'Dana Fidyah' }), entry('Wakaf', { defaultFundPurpose: 'Dana Wakaf' }),
      entry('Penerimaan Kegiatan'), entry('Pendapatan Lainnya'),
    ]),
    expense: Object.freeze([
      entry('Operasional Masjid'), entry('Listrik dan Utilitas'), entry('Kebersihan'), entry('Pemeliharaan'),
      entry('Bisyaroh'), entry('Kegiatan Dakwah'), entry('Sosial dan Santunan'), entry('Pembangunan dan Renovasi'),
      entry('Perlengkapan'), entry('Administrasi'), entry('Penyaluran Zakat'), entry('Penyaluran Fidyah'),
      entry('Penggunaan Wakaf'), entry('Pengeluaran Lainnya'),
    ]),
  }),
  tpq: Object.freeze({
    income: Object.freeze([
      entry('SPP', { studentCodeRequired: true, defaultFundPurpose: 'Operasional TPQ' }),
      entry('Pendaftaran', { studentCodeRequired: true, defaultFundPurpose: 'Operasional TPQ' }),
      entry('Buku Prestasi', { studentCodeRequired: true, defaultFundPurpose: 'Perlengkapan Santri' }),
      entry('Seragam', { studentCodeRequired: true, defaultFundPurpose: 'Perlengkapan Santri' }),
      entry('Infaq TPQ'), entry('Donasi Kegiatan'), entry('Bantuan/Subsidi'), entry('Pemasukan Lainnya'),
    ]),
    expense: Object.freeze([
      entry('Honor Pengajar'), entry('Buku dan Bahan Ajar'), entry('ATK'), entry('Seragam'),
      entry('Konsumsi'), entry('Kegiatan Santri'), entry('Sarana dan Peralatan'), entry('Kebersihan'),
      entry('Listrik dan Operasional'), entry('Transportasi'), entry('Pengembalian Pembayaran'), entry('Pengeluaran Lainnya'),
    ]),
  }),
});

export function findFinanceCategory(scope, direction, category) {
  return FINANCE_CATEGORY_CATALOG[scope]?.[direction]?.find((item) => item.category.toLowerCase() === String(category).trim().toLowerCase()) ?? null;
}

export const BENDAHARA_PAYMENT_METHODS = Object.freeze([
  'Tunai',
  'Transfer BSI',
  'QRIS',
  'Auto-Debet Bank',
]);

export const BENDAHARA_CATEGORY_CATALOG = Object.freeze([
  Object.freeze({
    name: 'Taklim / Kajian',
    aliases: Object.freeze(['taklim/kajian', 'taklim dan kajian', 'kajian']),
    defaultFundPurpose: 'Kegiatan Dakwah',
    description: 'Infaq, konsumsi, bingkisan, atau bisyaroh kajian & majelis taklim.',
    income: Object.freeze({ category: 'Penerimaan Kegiatan', subcategory: 'Infaq Taklim / Kajian', fundPurpose: 'Kegiatan Dakwah' }),
    expense: Object.freeze({ category: 'Kegiatan Dakwah', subcategory: 'Taklim / Kajian', fundPurpose: 'Kegiatan Dakwah' }),
  }),
  Object.freeze({
    name: 'Operasional',
    aliases: Object.freeze(['operasional masjid', 'infaq operasional']),
    defaultFundPurpose: 'Operasional Masjid',
    description: 'Infaq operasional, listrik/WiFi/air (otomatis terpetakan ke Listrik dan Utilitas), konsumsi rapat, dan kebutuhan harian.',
    income: Object.freeze({ category: 'Infaq', subcategory: 'Infaq Operasional', fundPurpose: 'Operasional Masjid' }),
    expense: Object.freeze({ category: 'Operasional Masjid', subcategory: 'Operasional Masjid', fundPurpose: 'Operasional Masjid' }),
  }),
  Object.freeze({
    name: 'Bisyaroh Khotib Jumat',
    aliases: Object.freeze(['bisyaroh khotib', 'khotib jumat']),
    defaultFundPurpose: 'Kegiatan Dakwah',
    description: 'Bisyaroh khotib shalat Jumat atau titipan khusus khotib.',
    income: Object.freeze({ category: 'Infaq', subcategory: 'Bisyaroh Khotib Jumat', fundPurpose: 'Kegiatan Dakwah' }),
    expense: Object.freeze({ category: 'Bisyaroh', subcategory: 'Bisyaroh Khotib Jumat', fundPurpose: 'Kegiatan Dakwah' }),
  }),
  Object.freeze({
    name: 'Imam Masjid',
    aliases: Object.freeze(['bisyaroh imam', 'bisyaroh imam masjid']),
    defaultFundPurpose: 'Operasional Masjid',
    description: 'Bisyaroh bulanan imam utama dan imam kedua masjid.',
    income: Object.freeze({ category: 'Infaq', subcategory: 'Imam Masjid', fundPurpose: 'Operasional Masjid' }),
    expense: Object.freeze({ category: 'Bisyaroh', subcategory: 'Imam Masjid', fundPurpose: 'Operasional Masjid' }),
  }),
  Object.freeze({
    name: 'PHBI',
    aliases: Object.freeze(['hari besar islam', 'kegiatan phbi']),
    defaultFundPurpose: 'Kegiatan PHBI',
    description: 'Penerimaan maupun pengeluaran Peringatan Hari Besar Islam (Ramadhan, Idul Fitri, Idul Adha, dll.).',
    income: Object.freeze({ category: 'Penerimaan Kegiatan', subcategory: 'PHBI', fundPurpose: 'Kegiatan PHBI' }),
    expense: Object.freeze({ category: 'Kegiatan Dakwah', subcategory: 'PHBI', fundPurpose: 'Kegiatan PHBI' }),
  }),
  Object.freeze({
    name: 'Infaq Jumat',
    aliases: Object.freeze(['kotak jumat']),
    defaultFundPurpose: 'Operasional Masjid',
    description: 'Penerimaan kotak infaq shalat Jumat.',
    income: Object.freeze({ category: 'Infaq', subcategory: 'Infaq Jumat', fundPurpose: 'Operasional Masjid' }),
    expense: Object.freeze({ category: 'Operasional Masjid', subcategory: 'Infaq Jumat', fundPurpose: 'Operasional Masjid' }),
  }),
  Object.freeze({
    name: 'Donasi',
    aliases: Object.freeze(['donasi umum']),
    defaultFundPurpose: 'Operasional Masjid',
    description: 'Donasi umum jamaah/pihak luar dan penyalurannya.',
    income: Object.freeze({ category: 'Donasi', subcategory: 'Donasi Umum', fundPurpose: 'Operasional Masjid' }),
    expense: Object.freeze({ category: 'Sosial dan Santunan', subcategory: 'Penyaluran Donasi', fundPurpose: 'Dana Sosial' }),
  }),
  Object.freeze({
    name: 'Admin Bank',
    aliases: Object.freeze(['biaya admin bank', 'administrasi bank']),
    defaultFundPurpose: 'Administrasi Bank',
    description: 'Potongan biaya administrasi bank atau penyesuaian/bagi hasil rekening BSI.',
    income: Object.freeze({ category: 'Pendapatan Lainnya', subcategory: 'Penyesuaian Bank', fundPurpose: 'Administrasi Bank' }),
    expense: Object.freeze({ category: 'Administrasi', subcategory: 'Admin Bank', fundPurpose: 'Administrasi Bank' }),
  }),
  Object.freeze({
    name: 'JPU',
    aliases: Object.freeze(['jumat peduli umat', 'dana sosial jpu']),
    defaultFundPurpose: 'Dana Sosial JPU',
    description: 'Penerimaan donasi dan penyaluran santunan / Jumat Berkah program Jumat Peduli Umat.',
    income: Object.freeze({ category: 'Donasi', subcategory: 'Donasi JPU', fundPurpose: 'Dana Sosial JPU' }),
    expense: Object.freeze({ category: 'Sosial dan Santunan', subcategory: 'Penyaluran JPU', fundPurpose: 'Dana Sosial JPU' }),
  }),
]);

function normalizeBendaharaCategoryKey(value) {
  return String(value ?? '')
    .trim()
    .replace(/['’`]/g, '')
    .replace(/\s*\/\s*/g, ' / ')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

const UTILITY_EXPENSE_PATTERN = /\b(listrik|pln|wifi|internet|air|pdam)\b/i;

export function mapBendaharaCategory(rawCategory, direction, description = '', { isJpuSheet = false } = {}) {
  if (direction !== 'income' && direction !== 'expense') return null;
  const trimmed = String(rawCategory ?? '').trim();
  const effectiveRaw = trimmed || (isJpuSheet ? 'JPU' : '');
  if (!effectiveRaw) return null;

  const key = normalizeBendaharaCategoryKey(effectiveRaw);
  const matchedBendahara = BENDAHARA_CATEGORY_CATALOG.find((item) => {
    if (normalizeBendaharaCategoryKey(item.name) === key) return true;
    return item.aliases.some((alias) => normalizeBendaharaCategoryKey(alias) === key);
  });

  if (matchedBendahara) {
    if (matchedBendahara.name === 'Operasional' && direction === 'expense' && UTILITY_EXPENSE_PATTERN.test(String(description ?? ''))) {
      return {
        category: 'Listrik dan Utilitas',
        subcategory: 'Listrik & Utilitas',
        fundPurpose: 'Operasional Masjid',
        originalCategory: effectiveRaw,
      };
    }
    const target = matchedBendahara[direction];
    return {
      category: target.category,
      subcategory: target.subcategory,
      fundPurpose: target.fundPurpose,
      originalCategory: effectiveRaw,
    };
  }

  const catalogMatch = findFinanceCategory('dkm', direction, effectiveRaw);
  if (catalogMatch) {
    return {
      category: catalogMatch.category,
      subcategory: catalogMatch.category,
      fundPurpose: catalogMatch.defaultFundPurpose || (isJpuSheet ? 'Dana Sosial JPU' : 'Operasional Masjid'),
      originalCategory: effectiveRaw,
    };
  }

  return null;
}

