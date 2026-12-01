import { describe, it, expect } from 'vitest';
import {
  validasiInputMenu,
  filterMenuByKataKunci,
  pilihMenuAcak,
} from './menuUtils';

describe('validasiInputMenu', () => {
  it('mengembalikan valid true untuk nama dan kategori yang sesuai', () => {
    const nama = 'Nasi Goreng Spesial';
    const kategori = 'Makanan Berat';

    const hasil = validasiInputMenu(nama, kategori);

    expect(hasil).toEqual({ valid: true, pesan: '' });
  });

  it('menolak input yang kosong atau hanya berisi spasi', () => {
    const nama = '   ';
    const kategori = 'Minuman';

    const hasil = validasiInputMenu(nama, kategori);

    expect(hasil.valid).toBe(false);
    expect(hasil.pesan).toBe('Nama menu dan kategori wajib diisi.');
  });

  it('menolak nama menu yang kurang dari 3 karakter atau bukan string', () => {
    const hasilPendek = validasiInputMenu('Es', 'Minuman');
    const hasilNonString = validasiInputMenu(12345, null);

    expect(hasilPendek.valid).toBe(false);
    expect(hasilPendek.pesan).toBe('Nama menu minimal 3 karakter.');
    expect(hasilNonString.valid).toBe(false);
  });
});

describe('filterMenuByKataKunci', () => {
  const daftarMenu = [
    { id: 1, nama: 'Mie Ayam Bakso', kategori: 'Makanan Berat' },
    { id: 2, nama: 'Es Teh Manis', kategori: 'Minuman' },
    { id: 3, nama: 'Ayam Geprek', kategori: 'Makanan Berat' },
  ];

  it('menyaring menu berdasarkan kata kunci tanpa membedakan huruf besar-kecil', () => {
    const hasil = filterMenuByKataKunci(daftarMenu, 'ayam', 'Semua');

    expect(hasil).toHaveLength(2);
    expect(hasil[0].nama).toBe('Mie Ayam Bakso');
    expect(hasil[1].nama).toBe('Ayam Geprek');
  });

  it('menyaring menu berdasarkan kombinasi kata kunci dan kategori tertentu', () => {
    const hasil = filterMenuByKataKunci(daftarMenu, 'es', 'Minuman');

    expect(hasil).toHaveLength(1);
    expect(hasil[0].id).toBe(2);
  });

  it('mengembalikan array kosong jika input menus tidak valid atau tidak ada kecocokan', () => {
    const hasilTidakCocok = filterMenuByKataKunci(daftarMenu, 'Sate Kambing', 'Semua');
    const hasilInvalid = filterMenuByKataKunci(null, 'ayam', 'Semua');

    expect(hasilTidakCocok).toEqual([]);
    expect(hasilInvalid).toEqual([]);
  });
});

describe('pilihMenuAcak', () => {
  const daftarMenu = [
    { id: 1, nama: 'Mie Ayam', kategori: 'Makanan Berat' },
    { id: 2, nama: 'Soto Ayam', kategori: 'Makanan Berat' },
    { id: 3, nama: 'Jus Alpukat', kategori: 'Minuman' },
  ];

  it('memilih satu item menu sesuai indeks acak yang dihasilkan', () => {
    const mockRandom = () => 0.5;

    const hasil = pilihMenuAcak(daftarMenu, mockRandom);

    expect(hasil).toEqual({ id: 2, nama: 'Soto Ayam', kategori: 'Makanan Berat' });
  });

  it('mengembalikan null jika daftar menu kosong', () => {
    const hasil = pilihMenuAcak([]);

    expect(hasil).toBeNull();
  });

  it('mengembalikan null jika parameter bukan array', () => {
    const hasil = pilihMenuAcak(undefined);

    expect(hasil).toBeNull();
  });
});