/**
 * Memformat angka menjadi string mata uang Rupiah tanpa desimal.
 * Contoh: 1850000 -> "Rp 1.850.000"
 */
export function formatRupiah(amount) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return 'Hubungi Kami';
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numeric);
}

/**
 * Mengubah format input HTML date ("YYYY-MM-DD") ke tanggal Indonesia ("15 Agustus 2027").
 * Parsing dilakukan manual agar tidak terkena pergeseran hari akibat timezone UTC.
 */
export function formatDateIndo(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return 'Belum ditentukan';

  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return isoDate;
  }

  const [year, month, day] = parts;
  const localDate = new Date(year, month - 1, day);

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(localDate);
}