import { useState, useEffect } from "react";
import { getPemenang } from "../api/api"; // ✅ ambil langsung dari server

const ROWS_PER_PAGE = 10;

export default function WinnerTable({ refreshSignal }) {
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(
    document.body.classList.contains("dark")
  );

  // === deteksi dark mode ===
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  // === ambil data pemenang dari server ===
  const loadWinners = async () => {
    try {
      setLoading(true);
      const { data } = await getPemenang();
      // sort terbaru dulu
      const sorted = data.sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );
      setRows(sorted);
    } catch (err) {
      console.error("❌ Gagal memuat data pemenang:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWinners();
  }, []);

  // kalau ada refresh signal dari spin wheel
  useEffect(() => {
    if (refreshSignal) loadWinners();
  }, [refreshSignal]);

  const totalPages = Math.ceil(rows.length / ROWS_PER_PAGE);
  const currentRows = rows.slice(
    (page - 1) * ROWS_PER_PAGE,
    page * ROWS_PER_PAGE
  );

  const handlePrev = () => setPage((p) => Math.max(p - 1, 1));
  const handleNext = () => setPage((p) => Math.min(p + 1, totalPages));

  return (
    <div
      className={`p-4 rounded-lg shadow mt-6 w-full max-w-5xl overflow-x-auto ${
        isDarkMode ? "bg-[#1f2937] text-white" : "bg-white text-gray-800"
      }`}
    >
      <h2 className="text-xl font-bold mb-4">Pemenang Terbaru</h2>

      <table
        className={`w-full border-collapse min-w-[600px] ${
          isDarkMode ? "text-white" : "text-gray-800"
        }`}
      >
        <thead>
          <tr className={isDarkMode ? "bg-gray-700" : "bg-gray-200"}>
            <th className="px-4 py-2 border">ID User</th>
            <th className="px-4 py-2 border">Nama Hadiah</th>
            <th className="px-4 py-2 border">Tanggal</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan="3" className="px-4 py-2 text-center">
                Memuat data...
              </td>
            </tr>
          ) : currentRows.length === 0 ? (
            <tr>
              <td colSpan="3" className="px-4 py-2 text-center text-gray-400">
                Belum ada pemenang.
              </td>
            </tr>
          ) : (
            currentRows.map((r, i) => (
              <tr
                key={r.id || i}
                className={
                  isDarkMode
                    ? i % 2 === 0
                      ? "bg-gray-800"
                      : "bg-gray-700"
                    : i % 2 === 0
                    ? "bg-white"
                    : "bg-gray-50"
                }
              >
                <td className="px-4 py-2 border">{r.id_gundala}</td>
                <td className="px-4 py-2 border">{r.nama_barang}</td>
                <td className="px-4 py-2 border">
                  {new Date(r.created_at).toLocaleString("id-ID")}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {rows.length > ROWS_PER_PAGE && (
        <div className="flex justify-between mt-4">
          <button
            onClick={handlePrev}
            disabled={page === 1}
            className={`px-3 py-1 rounded disabled:opacity-50 ${
              isDarkMode ? "bg-gray-600" : "bg-gray-300"
            }`}
          >
            Prev
          </button>
          <span>{`Halaman ${page} dari ${totalPages}`}</span>
          <button
            onClick={handleNext}
            disabled={page === totalPages}
            className={`px-3 py-1 rounded disabled:opacity-50 ${
              isDarkMode ? "bg-gray-600" : "bg-gray-300"
            }`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
