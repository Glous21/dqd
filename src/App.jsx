// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import SpinWheel from "./components/SpinWheel";
import WinnerTable from "./components/WinnerTable";
// ❌ ganti import yang salah
// import { getHistory } from "./api/api";
import { getPemenang } from "./api/api"; // ✅ perbaikan
import Login from "./components/Login";

function Home({ onLogout }) {
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const user = JSON.parse(localStorage.getItem("user")); // ambil info user login

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        // ❌ sebelumnya getHistory()
        // const { data } = await getHistory();
        const { data } = await getPemenang(); // ✅ perbaikan
        setHistory(data);
      } catch (err) {
        console.error("Gagal ambil history:", err);
      }
    };
    fetchHistory();
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove("light");
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      document.body.classList.add("light");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleNewWinner = (winner) => setHistory((prev) => [winner, ...prev]);

  return (
    <div className="min-h-screen p-4 flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-5xl mb-6 grid grid-cols-3 items-center">
        {/* Logo kiri */}
        <div className="flex justify-start">
          <img
            src="/logo-kapten.png"
            alt="Kapten Naratel"
            className="h-12 sm:h-16 w-auto"
          />
        </div>

        {/* Judul tengah */}
        <h1 className="text-2xl sm:text-3xl font-bold text-center">
          Spin Wheel Kapten Naratel
        </h1>

        {/* Tombol kanan */}
        <div className="flex gap-2 justify-end">
          <button
            onClick={() => setDarkMode((v) => !v)}
            className="bg-gray-500 text-white px-2 py-1 text-sm rounded hover:bg-gray-600"
          >
            {darkMode ? "🌞 Light" : "🌙 Dark"}
          </button>

          <button
            onClick={onLogout}
            className="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Info kd_layanan aktif */}
      {user?.kd_layanan && (
        <div className="mb-4 text-sm text-gray-600">
          <span className="font-semibold">Kode Layanan:</span>{" "}
          <span className="text-orange-600">{user.kd_layanan}</span>
        </div>
      )}

      {/* Komponen utama */}
      <SpinWheel onNewWinner={handleNewWinner} />
      <WinnerTable history={history} />
    </div>
  );
}

export default function App() {
  // ambil data user (username + kd_layanan)
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const handleLogin = (data) => setUser(data);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        {!user ? (
          <>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="*" element={<Login onLogin={handleLogin} />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Home onLogout={handleLogout} />} />
            <Route path="*" element={<Home onLogout={handleLogout} />} />
          </>
        )}
      </Routes>
    </Router>
  );
}
