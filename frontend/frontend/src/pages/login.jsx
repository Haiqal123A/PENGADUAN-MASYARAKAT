import { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

export default function Login({ setIsLogin, setShowRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const toastStyle = {
    borderRadius: "14px",
    color: "#fff",
    fontWeight: "600",
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("id", user.id);
      localStorage.setItem("role", user.role);
      localStorage.setItem("name", user.name);
      localStorage.setItem("email", user.email);

      toast.success("Login berhasil! Selamat datang kembali.", {
        duration: 2500,
        position: "top-center",
        style: {
          ...toastStyle,
          background: "#16a34a",
        },
      });

      setTimeout(() => {
        setIsLogin(true);
      }, 900);
    } catch (error) {
      console.log(error);

      toast.error("Login gagal! Email atau password salah.", {
        duration: 3000,
        position: "top-center",
        style: {
          ...toastStyle,
          background: "#dc2626",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020617] px-4 py-8">
      <Toaster />

      {/* Background Effect */}
      <div className="absolute -left-36 -top-36 h-96 w-96 rounded-full bg-blue-600 opacity-40 blur-[120px]" />
      <div className="absolute -bottom-36 -right-36 h-96 w-96 rounded-full bg-purple-600 opacity-40 blur-[120px]" />
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500 opacity-10 blur-[150px]" />

      <div className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-white/10 shadow-2xl shadow-blue-950/50 backdrop-blur-2xl md:grid-cols-2">
        {/* Left Section */}
        <div className="relative hidden overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 p-12 text-white md:flex md:flex-col md:justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.25),transparent_35%)]" />

          <div className="relative z-10">
            <h1 className="mb-5 text-4xl font-black leading-tight">
              Sistem Pengaduan Masyarakat
            </h1>

            <p className="text-lg leading-relaxed text-white/80">
              Platform digital untuk mengelola laporan masyarakat secara cepat,
              transparan, dan aman.
            </p>

            {/* Illustration */}
            <div className="mt-10 rounded-[28px] border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
              <div className="relative mx-auto h-56 w-full">
                <div className="absolute left-1/2 top-4 h-28 w-28 -translate-x-1/2 rounded-full bg-white/20 blur-2xl" />

                <div className="absolute left-1/2 top-5 flex h-24 w-24 -translate-x-1/2 items-center justify-center rounded-3xl bg-white text-5xl shadow-xl">
                  📢
                </div>

                <div className="absolute bottom-10 left-2 w-40 rounded-2xl border border-white/20 bg-white/20 p-4 shadow-lg backdrop-blur-md">
                  <div className="mb-3 h-3 w-24 rounded-full bg-white/70" />
                  <div className="mb-2 h-2 w-28 rounded-full bg-white/40" />
                  <div className="h-2 w-20 rounded-full bg-white/40" />
                </div>

                <div className="absolute bottom-2 right-2 w-44 rounded-2xl bg-white p-4 text-gray-800 shadow-xl">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100">
                      ✅
                    </div>

                    <div className="flex-1">
                      <div className="h-2 w-20 rounded-full bg-gray-300" />
                      <div className="mt-2 h-2 w-12 rounded-full bg-gray-200" />
                    </div>
                  </div>

                  <div className="h-2 w-full rounded-full bg-gray-200" />
                  <div className="mt-2 h-2 w-24 rounded-full bg-gray-200" />
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 rounded-3xl border border-white/20 bg-white/15 p-6 backdrop-blur-xl">
            <p className="text-sm leading-relaxed text-white/85">
              “Sampaikan, pantau, dan kelola pengaduan dengan sistem yang lebih
              modern dan efisien.”
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="bg-white p-8 sm:p-12">
          <div className="mb-9">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-lg md:hidden">
              <span className="text-3xl">📢</span>
            </div>

            <h2 className="text-3xl font-black text-gray-900 sm:text-4xl">
              Selamat Datang
            </h2>

            <p className="mt-3 text-gray-500">
              Masukkan akun kamu untuk melanjutkan
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="mb-5">
              <label className="mb-2 block text-sm font-bold text-gray-700">
                Email
              </label>

              <input
                type="email"
                placeholder="contoh@email.com"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-sm font-bold text-gray-700">
                Password
              </label>

              <input
                type="password"
                placeholder="Masukkan password"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 text-gray-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <label className="mb-7 flex cursor-pointer items-center gap-2 text-sm text-gray-500">
              <input
                type="checkbox"
                className="h-4 w-4 rounded accent-blue-600"
              />
              Ingat saya
            </label>

            <button
              type="submit"
              disabled={loading}
              className={`w-full rounded-2xl py-4 font-black text-white shadow-xl shadow-blue-500/30 transition-all duration-300 ${
                loading
                  ? "cursor-not-allowed bg-gray-400"
                  : "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-blue-500/40 active:scale-[0.98]"
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Memproses...
                </span>
              ) : (
                "Login Sekarang"
              )}
            </button>
          </form>

          <div className="my-8 flex items-center">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="px-4 text-sm text-gray-400">atau</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <p className="text-center text-gray-600">
            Belum punya akun?{" "}
            <button
              type="button"
              onClick={() => setShowRegister(true)}
              className="font-black text-blue-600 transition hover:text-indigo-700 hover:underline"
            >
              Register
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}