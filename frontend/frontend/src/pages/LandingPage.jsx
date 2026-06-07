export default function LandingPage({
  openLogin,
  openRegister,
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 overflow-hidden">

      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-white/40 px-10 py-5 flex items-center justify-between shadow-lg">

        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
        
Smart Report System
        </h1>

        <div className="flex gap-4">

          {!localStorage.getItem("token") ? (
            <>
              <button
                onClick={openLogin}
                className="px-6 py-3 rounded-2xl bg-white text-indigo-600 font-bold shadow hover:scale-105 transition"
              >
                Login
              </button>

              <button
                onClick={openRegister}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold shadow-lg hover:scale-105 transition"
              >
                Register
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="px-6 py-3 rounded-2xl bg-red-500 text-white font-bold shadow-lg hover:scale-105 transition"
            >
              Logout
            </button>
          )}

        </div>

      </nav>

      <section className="pt-36 px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">

        <div>

          <span className="bg-blue-100 text-blue-600 px-5 py-2 rounded-full font-bold">
            Sistem Pengaduan Masyarakat
          </span>

          <h1 className="text-6xl font-extrabold leading-tight mt-7 text-slate-800">
            Laporkan Masalah
            <span className="block bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Di Sekitarmu
            </span>
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-8">
            Sampaikan laporan warga seperti jalan rusak, sampah, banjir,
            dan kriminal secara mudah, cepat, dan transparan.
          </p>

          <div className="flex gap-4 mt-9 flex-wrap">

            {!localStorage.getItem("token") ? (
              <>
                <button
                  onClick={openLogin}
                  className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition"
                >
                  Masuk Sekarang
                </button>

                <button
                  onClick={openRegister}
                  className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition"
                >
                  Buat Akun
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    const role = localStorage.getItem("role");

                    if (role === "super_admin") {
                      window.location.reload();
                    } else if (role === "admin") {
                      window.location.reload();
                    } else {
                      window.location.reload();
                    }
                  }}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition"
                >
                  Masuk Dashboard
                </button>

                <button
                  onClick={() => {
                    localStorage.clear();
                    window.location.reload();
                  }}
                  className="bg-red-500 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition"
                >
                  Logout
                </button>
              </>
            )}

          </div>

        </div>

        <div className="relative">

          <div className="bg-white/80 backdrop-blur rounded-[40px] p-8 shadow-2xl border border-white hover:-translate-y-2 transition-all duration-500">

            <div className="flex items-center justify-between mb-6">

              <div>
                <h2 className="text-2xl font-bold text-slate-800">
Smart Report System
                </h2>

                <p className="text-gray-500">
                  Update realtime
                </p>
              </div>

            </div>

            <div className="space-y-5">

              <div className="bg-slate-50 rounded-3xl p-5 shadow">
                <div className="flex justify-between">
                  <h3 className="font-bold text-slate-800">
                    Jalan Rusak
                  </h3>

              
                </div>

                <p className="text-gray-500 mt-2">
                  Jalan utama berlubang dan membahayakan pengendara.
                </p>
              </div>

              <div className="bg-slate-50 rounded-3xl p-5 shadow">
                <div className="flex justify-between">
                  <h3 className="font-bold text-slate-800">
                    Sampah Menumpuk
                  </h3>

                  
                </div>

                <p className="text-gray-500 mt-2">
                  Sampah menumpuk di sekitar pemukiman warga.
                </p>
              </div>

              <div className="bg-slate-50 rounded-3xl p-5 shadow">
                <div className="flex justify-between">
                  <h3 className="font-bold text-slate-800">
                    Banjir
                  </h3>

                 
                </div>

                <p className="text-gray-500 mt-2">
                  Genangan air terjadi setelah hujan deras.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}