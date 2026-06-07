import { useState } from "react";

export default function ProfilePage({
  totalLaporan,
  totalApproved,
  totalPending,
}) {
  const name = localStorage.getItem("name") || "User";
  const email = localStorage.getItem("email") || "user@gmail.com";
  const role = localStorage.getItem("role") || "user";

  const [profileImage, setProfileImage] = useState(
    localStorage.getItem(`profileImage_${email}`) ||
      "https://i.pravatar.cc/300"
  );

  const totalRejected =
    Number(totalLaporan) - Number(totalApproved) - Number(totalPending);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      localStorage.setItem(`profileImage_${email}`, reader.result);
      setProfileImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-7xl mx-auto fade-in">

      <div className="mb-8">
        <span className="bg-indigo-100 text-indigo-600 px-5 py-2 rounded-full font-bold">
          Profile Center
        </span>

        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mt-5">
          Profil Pengguna
        </h1>

        <p className="text-gray-500 mt-3 text-lg max-w-2xl">
          Lihat identitas akun, statistik laporan, badge, dan aktivitas kamu di sistem pengaduan.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        <div className="xl:col-span-2 bg-white/90 backdrop-blur-xl rounded-[45px] shadow-[0_30px_90px_rgba(59,130,246,0.22)] border border-white overflow-hidden hover:-translate-y-1 transition-all duration-500">

          <div className="relative bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-10 rounded-b-[45px] overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/20 rounded-full blur-3xl"></div>

            <p className="text-white/80 font-bold">
              Smart Report Profile
            </p>

            <h2 className="text-4xl font-extrabold text-white mt-2">
              Selamat datang, {name}
            </h2>

            <div className="mt-10 bg-white/95 backdrop-blur-xl rounded-[35px] p-7 shadow-2xl border border-white flex items-center gap-7 relative z-10">
              <div className="relative">
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-32 h-32 rounded-[32px] border-4 border-white shadow-xl object-cover"
                />

                <label className="absolute -bottom-3 -right-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:scale-110 transition text-white w-12 h-12 flex items-center justify-center rounded-2xl cursor-pointer shadow-xl">
                  ✏️
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
              </div>

              <div>
                <h1 className="text-4xl font-extrabold text-slate-800">
                  {name}
                </h1>

                <p className="text-gray-500 text-lg mt-2">
                  {email}
                </p>

                <span className="inline-block mt-4 bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full font-bold uppercase">
                  {role}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8 px-8">
            {[
              ["Total", totalLaporan, "text-blue-600", "bg-blue-100"],
              ["Approved", totalApproved, "text-green-600", "bg-green-100"],
              ["Pending", totalPending, "text-yellow-600", "bg-yellow-100"],
              [
                "Rejected",
                totalRejected < 0 ? 0 : totalRejected,
                "text-red-600",
                "bg-red-100",
              ],
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/90 rounded-3xl p-6 shadow-xl border border-white hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
              >
                <p className="text-gray-500 font-semibold">
                  {item[0]}
                </p>

                <h2 className={`text-4xl font-extrabold mt-3 ${item[2]}`}>
                  {item[1]}
                </h2>

                <div className={`mt-4 h-2 rounded-full ${item[3]}`}></div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 px-8 pb-8">
            <div className="bg-slate-50 rounded-3xl p-7 border border-slate-100 hover:-translate-y-1 transition-all duration-300">
              <h2 className="text-2xl font-extrabold text-slate-800 mb-4">
                Tentang Akun
              </h2>

              <p className="text-gray-600 leading-8">
                Akun ini digunakan untuk membuat laporan, memantau status,
                dan berdiskusi melalui komentar pada laporan public.
              </p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-7 border border-slate-100 hover:-translate-y-1 transition-all duration-300">
              <h2 className="text-2xl font-extrabold text-slate-800 mb-4">
                Detail Identitas
              </h2>

              <div className="space-y-4">
                <p className="text-gray-600">
                  <span className="font-bold text-slate-800">Nama:</span>{" "}
                  {name}
                </p>

                <p className="text-gray-600 break-all">
                  <span className="font-bold text-slate-800">Email:</span>{" "}
                  {email}
                </p>

                <p className="text-gray-600">
                  <span className="font-bold text-slate-800">Role:</span>{" "}
                  {role}
                </p>
              </div>
            </div>
          </div>

        </div>

        <div className="space-y-8">

          <div className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-[40px] p-8 text-white shadow-[0_30px_90px_rgba(59,130,246,0.35)] relative overflow-hidden hover:-translate-y-1 transition-all duration-500">
            <div className="absolute -top-16 -right-16 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>

            <h2 className="text-3xl font-extrabold">
              Level Aktivitas
            </h2>

            <p className="text-white/80 mt-3 leading-7">
              Semakin banyak laporan yang dibuat dan dipantau, semakin aktif akun kamu.
            </p>

            <div className="mt-6 bg-white/20 rounded-2xl p-4">
              <p className="text-white/80">Status akun</p>
              <h3 className="text-2xl font-extrabold mt-1">
                Active Reporter
              </h3>
            </div>
          </div>

          <div className="bg-white/90 rounded-[40px] p-8 shadow-2xl border border-white hover:-translate-y-1 transition-all duration-500">
            <h2 className="text-3xl font-extrabold text-slate-800 mb-5">
              Badge
            </h2>

            <div className="flex gap-3 flex-wrap">
              <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-bold">
                ⭐ Active User
              </span>

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold">
                ✔ Trusted
              </span>

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-bold">
                💬 Public Commenter
              </span>
            </div>
          </div>

          <div className="bg-white/90 rounded-[40px] p-8 shadow-2xl border border-white hover:-translate-y-1 transition-all duration-500">
            <h2 className="text-3xl font-extrabold text-slate-800 mb-4">
              Quote
            </h2>

            <p className="text-gray-600 italic leading-8">
              “Laporan kecil dari warga bisa menjadi langkah besar untuk lingkungan yang lebih baik.”
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}