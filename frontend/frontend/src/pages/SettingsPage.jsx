import { useState } from "react";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const role = localStorage.getItem("role") || "user";

  const [name, setName] = useState(localStorage.getItem("name") || "");
  const [email, setEmail] = useState(localStorage.getItem("email") || "");
  const [password, setPassword] = useState("");

  const saveSettings = () => {
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    toast.success("Pengaturan berhasil disimpan");
  };

  return (
  <div className="max-w-7xl mx-auto fade-in px-2">

    <div className="mb-10">
      <span className="bg-indigo-100 text-indigo-600 px-5 py-2 rounded-full font-bold">
        Account Center
      </span>

      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mt-5">
        Pengaturan Akun
      </h1>

      <p className="text-gray-500 mt-3 text-lg max-w-2xl">
        Atur informasi akun, keamanan, dan sesi login dashboard kamu dengan tampilan yang lebih rapi.
      </p>
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">

      <div className="xl:col-span-2 bg-white/90 backdrop-blur-xl rounded-[42px] p-10 shadow-[0_25px_80px_rgba(59,130,246,0.18)] border border-white hover:-translate-y-1 transition-all duration-500">

        <div className="flex items-center gap-5 mb-10">
          <div className="w-20 h-20 rounded-[28px] bg-gradient-to-r from-indigo-600 to-blue-600 text-white flex items-center justify-center text-3xl font-extrabold shadow-xl shadow-blue-300/40">
            {name?.charAt(0).toUpperCase() || "U"}
          </div>

          <div>
            <h2 className="text-4xl font-extrabold text-slate-800">
              Informasi Akun
            </h2>

            <p className="text-gray-500 mt-2">
              Data ini digunakan untuk identitas akun dashboard.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100">
            <label className="text-sm font-bold text-gray-500">
              Nama
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-3 bg-white px-5 py-4 rounded-2xl outline-none border border-slate-100 focus:ring-4 focus:ring-indigo-200 transition"
            />
          </div>

          <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100">
            <label className="text-sm font-bold text-gray-500">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-3 bg-white px-5 py-4 rounded-2xl outline-none border border-slate-100 focus:ring-4 focus:ring-indigo-200 transition"
            />
          </div>

          <div className="md:col-span-2 bg-slate-50 rounded-3xl p-5 border border-slate-100">
            <label className="text-sm font-bold text-gray-500">
              Password Baru
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password baru"
              className="w-full mt-3 bg-white px-5 py-4 rounded-2xl outline-none border border-slate-100 focus:ring-4 focus:ring-indigo-200 transition"
            />
          </div>
        </div>

        <button
          onClick={saveSettings}
          className="mt-8 w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-4 rounded-2xl shadow-xl shadow-blue-300/40 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 font-bold"
        >
          Simpan Perubahan
        </button>

      </div>

      <div className="space-y-8">

        <div className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-[42px] p-8 text-white shadow-[0_25px_80px_rgba(59,130,246,0.35)] relative overflow-hidden hover:-translate-y-1 transition-all duration-500">
          <div className="absolute -top-16 -right-16 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>

          <p className="text-white/70">
            Login sebagai
          </p>

          <h2 className="text-4xl font-extrabold uppercase mt-2">
            {role}
          </h2>

          <p className="text-white/85 mt-5 leading-7">
            Role menentukan akses dashboard, komentar, pengelolaan laporan, dan izin admin.
          </p>
        </div>

        <div className="bg-white/90 rounded-[42px] p-8 shadow-[0_25px_80px_rgba(239,68,68,0.15)] border border-white hover:-translate-y-1 transition-all duration-500">
          <div className="w-16 h-16 rounded-3xl bg-red-100 text-red-500 flex items-center justify-center text-3xl mb-5">
            ⏻
          </div>

          <h2 className="text-4xl font-extrabold text-red-500 mb-3">
            Logout
          </h2>

          <p className="text-gray-500 leading-7 mb-7">
            Keluar dari akun dan kembali ke halaman landing. Semua sesi login akan dihapus dari browser.
          </p>

          <button
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            className="w-full bg-gradient-to-r from-red-500 to-rose-600 text-white py-4 rounded-2xl shadow-xl shadow-red-300/40 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 font-bold"
          >
            Logout Sekarang
          </button>
        </div>

      </div>

    </div>
  </div>
);


}