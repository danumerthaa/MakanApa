import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function FormTambahMenu({ onTambah }) {
  const [promptAi, setPromptAi] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [errorAi, setErrorAi] = useState('');
  const [infoDraf, setInfoDraf] = useState('');

  const [namaMenu, setNamaMenu] = useState('');
  const [kategori, setKategori] = useState('Makanan Berat');

  const handleGenerateDraf = async () => {
    if (!promptAi.trim()) {
      setErrorAi('Masukkan deskripsi keinginan makanan terlebih dahulu.');
      return;
    }

    setLoadingAi(true);
    setErrorAi('');
    setInfoDraf('');

    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`${API_URL}/ai/generate-menu`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ prompt: promptAi }),
      });

      const data = await response.json();

      if (!response.ok) {
        const pesanError = Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message || 'Gagal membuat draf menu dari AI.';
        setErrorAi(pesanError);
        return;
      }

      setNamaMenu(data.nama || '');
      setKategori(data.kategori || 'Makanan Berat');
      setInfoDraf(
        data.isFallback
          ? 'Respons AI tidak sesuai format, sistem menerapkan nilai draf standar. Silakan periksa sebelum menyimpan.'
          : 'Draf menu berhasil dibuat oleh AI. Periksa atau ubah data di bawah, lalu klik "Simpan Menu" untuk menyimpan ke database.'
      );
    } catch {
      setErrorAi('Tidak dapat terhubung ke server backend.');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!namaMenu.trim() || !kategori.trim()) return;

    await onTambah({
      nama: namaMenu.trim(),
      kategori: kategori.trim(),
      harga: 0,
    });

    setNamaMenu('');
    setKategori('Makanan Berat');
    setPromptAi('');
    setInfoDraf('');
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex flex-col gap-3">
        <h4 className="font-bold text-green-800 text-base">
          Bantuan Draf Menu dengan AI
        </h4>
        <p className="text-xs text-gray-600">
          Tuliskan keinginan makananmu dalam bahasa sehari-hari, AI akan menyiapkan draf isian form di bawah.
        </p>

        <textarea
          rows="2"
          placeholder="Contoh: pengen makanan berkuah hangat dan pedas buat malam hujan"
          value={promptAi}
          onChange={(e) => setPromptAi(e.target.value)}
          className="p-2.5 border border-gray-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-600"
        />

        <button
          type="button"
          onClick={handleGenerateDraf}
          disabled={loadingAi}
          className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-md text-sm transition self-start"
        >
          {loadingAi ? 'Membuat Draf...' : 'Buat Draf dengan AI'}
        </button>

        {errorAi && (
          <div className="p-3 bg-red-50 border border-red-300 text-red-700 rounded-md text-xs">
            <strong>Error AI:</strong> {errorAi}
          </div>
        )}

        {infoDraf && (
          <div className="p-3 bg-amber-50 border border-amber-300 text-amber-800 rounded-md text-xs">
            {infoDraf}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <h3 className="text-xl font-bold text-green-700 border-b pb-2">
          Konfirmasi & Simpan Menu Baru
        </h3>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">
            Nama Makanan / Minuman
          </label>
          <input
            type="text"
            placeholder="Nama Makanan"
            value={namaMenu}
            onChange={(e) => setNamaMenu(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">
            Kategori
          </label>
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-green-600"
          >
            <option value="Makanan Berat">Makanan Berat</option>
            <option value="Minuman">Minuman</option>
            <option value="Camilan">Camilan</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 rounded-md transition"
        >
          Simpan Menu
        </button>
      </form>
    </div>
  );
}