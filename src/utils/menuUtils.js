export function validasiInputMenu(nama, kategori) {
  if (typeof nama !== 'string' || typeof kategori !== 'string') {
    return { valid: false, pesan: 'Nama dan kategori harus berupa teks.' };
  }

  const namaTrim = nama.trim();
  const kategoriTrim = kategori.trim();

  if (!namaTrim || !kategoriTrim) {
    return { valid: false, pesan: 'Nama menu dan kategori wajib diisi.' };
  }

  if (namaTrim.length < 3) {
    return { valid: false, pesan: 'Nama menu minimal 3 karakter.' };
  }

  return { valid: true, pesan: '' };
}

export function filterMenuByKataKunci(menus, kataKunci = '', kategoriFilter = 'Semua') {
  if (!Array.isArray(menus)) {
    return [];
  }

  const keyword = typeof kataKunci === 'string' ? kataKunci.trim().toLowerCase() : '';

  return menus.filter((item) => {
    const cocokNama = item.nama.toLowerCase().includes(keyword);
    const cocokKategori = kategoriFilter === 'Semua' || item.kategori === kategoriFilter;
    return cocokNama && cocokKategori;
  });
}

export function pilihMenuAcak(menus, randomFn = Math.random) {
  if (!Array.isArray(menus) || menus.length === 0) {
    return null;
  }

  const index = Math.floor(randomFn() * menus.length);
  return menus[index];
}