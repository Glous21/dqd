import { useState } from "react";
import axios from "axios";

export default function Login({ onLogin }) {
  const [kodeUser, setKodeUser] = useState("");
  const [kdLayanan, setKdLayanan] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!kodeUser.trim() || !kdLayanan.trim()) {
      setMsg("Kode User dan Kode Layanan wajib diisi!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/user/auth/login", {
      kode_user: Number(kodeUser.trim()),
      kd_layanan: kdLayanan.trim(),
      });


      if (res.data.success) {
        localStorage.setItem("user", JSON.stringify(res.data.data));
        onLogin(res.data.data);
      } else {
        setMsg(res.data.message);
      }
    } catch (err) {
      console.error(err);
      setMsg("Login gagal, cek koneksi atau data Anda");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-yellow-300 to-orange-500">
      <form
        onSubmit={handleSubmit}
        className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg w-full max-w-sm"
      >
        <h2 className="text-xl font-bold mb-4 text-center text-gray-800">
          Login Kapten Naratel
        </h2>
        {msg && <p className="text-red-500 mb-2 text-center">{msg}</p>}

        <input
          type="number"
          placeholder="Masukkan Kode User (angka)"
          value={kodeUser}
          onChange={(e) => setKodeUser(e.target.value)}
          className="w-full border p-2 mb-3 rounded"
        />
        <input
          type="text"
          placeholder="Masukkan Kode Layanan"
          value={kdLayanan}
          onChange={(e) => setKdLayanan(e.target.value)}
          className="w-full border p-2 mb-3 rounded"
        />
        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-2 rounded shadow-md hover:bg-orange-600"
        >
          Login
        </button>
      </form>
    </div>
  );
}
