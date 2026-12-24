import { formatDateIndo } from './format.js';

/**
 * Membersihkan nomor telepon menjadi format internasional digit saja (contoh: 62812...).
 */
export function sanitizePhone(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

/**
 * Menyusun pesan inquiry terstruktur dari seluruh field form sesuai Project Brief.
 */
export function buildInquiryMessage(formData = {}, agencyName = 'FadTour Travel') {
  const name = formData.name?.trim() || '-';
  const institution = formData.institution?.trim();
  const packageName = formData.packageName?.trim() || 'Belum memilih paket';
  const participants = formData.participants ? `${formData.participants} orang` : '-';
  const departureDate = formData.departureDate
    ? formatDateIndo(formData.departureDate)
    : 'Fleksibel / Belum ditentukan';
  const notes = formData.notes?.trim();

  const lines = [
    `Halo Tim *${agencyName}*,`,
    'Saya ingin menanyakan informasi lebih lanjut mengenai paket perjalanan berikut:',
    '',
    `• *Nama:* ${name}`,
  ];

  if (institution) {
    lines.push(`• *Institusi/Organisasi:* ${institution}`);
  }

  lines.push(
    `• *Paket Diminati:* ${packageName}`,
    `• *Jumlah Peserta:* ${participants}`,
    `• *Rencana Berangkat:* ${departureDate}`
  );

  if (notes) {
    lines.push(`• *Catatan Tambahan:* ${notes}`);
  }

  lines.push('', 'Mohon info ketersediaan jadwal dan rincian penawarannya. Terima kasih!');

  return lines.join('\n');
}

/**
 * Mengubah nomor dan teks pesan menjadi link resmi WhatsApp API (wa.me).
 */
export function buildWhatsAppUrl(phone, message) {
  const cleanPhone = sanitizePhone(phone);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Helper cepat untuk tombol CTA di Navbar, Hero, atau Modal Layanan.
 */
export function buildQuickInquiryUrl(phone, topic, agencyName = 'NusaVaya Tour') {
  const message = `Halo Tim *${agencyName}*, saya ingin berkonsultasi mengenai *${topic}*. Mohon informasinya, terima kasih!`;
  return buildWhatsAppUrl(phone, message);
}