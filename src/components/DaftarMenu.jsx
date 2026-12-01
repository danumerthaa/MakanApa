import { useEffect, useMemo, useState } from 'react';
import KartuMenu from './KartuMenu';
import RingkasanData from './RingkasanData';
import { filterMenuByKataKunci } from '../utils/menuUtils';

export default function DaftarMenu({ menus = [], onHapus }) {
  const [inputCari, setInputCari] = useState('');
  const [kataKunciDebounce, setKataKunciDebounce] = useState('');
  const [kategoriFilter, setKategoriFilter] = useState('Semua');

  useEffect(() => {
    const timer = setTimeout(() => {
      setKataKunciDebounce(inputCari);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputCari]);

  const menuTersaring = useMemo(() => {
    return filterMenuByKataKunci(menus, kataKunciDebounce, kategoriFilter);
  }, [menus, kataKunciDebounce, kategoriFilter]);

  if (!Array.isArray(menus) || menus.length === 0) {
    return (
      <p className="text-center text-red-500 italic py-8">
        Belum ada data Menu. Silakan tambah menu pada halaman "Tambah Menu".
      </p>
    );
  }

  return (
    <div>
      <RingkasanData total={menuTersaring.length} />

      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          type="text"
          value={inputCari}
          onChange={(e) => setInputCari(e.target.value)}
          placeholder="Cari nama menu..."
          className="flex-grow p-2 border border-gray-300 rounded-md text-sm"
        />
        <select
          value={kategoriFilter}
          onChange={(e) => setKategoriFilter(e.target.value)}
          className="p-2 border border-gray-300 rounded-md text-sm bg-white"
        >
          <option value="Semua">Semua Kategori</option>
          <option value="Makanan Berat">Makanan Berat</option>
          <option value="Minuman">Minuman</option>
          <option value="Camilan">Camilan</option>
        </select>
      </div>

      {menuTersaring.length === 0 ? (
        <p className="text-center text-gray-500 text-sm py-4">
          Menu tidak ditemukan untuk kata kunci tersebut.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {menuTersaring.map((menu) => (
            <KartuMenu
              key={menu.id}
              id={menu.id}
              nama={menu.nama}
              kategori={menu.kategori}
              onHapus={onHapus}
            />
          ))}
        </div>
      )}
    </div>
  );
}