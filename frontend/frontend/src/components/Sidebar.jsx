export default function Sidebar({ activePage, setActivePage }) {
  const role = localStorage.getItem("role");

  const menuClass = (page) =>
    `w-full text-left px-5 py-3 rounded-2xl transition-all duration-300 font-semibold
    ${
      activePage === page
        ? "bg-white text-indigo-700 shadow-xl translate-x-2"
        : "text-white/80 hover:bg-white/20 hover:text-white hover:translate-x-2"
    }`;

  return (
    <div className="w-[285px] min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-blue-900 text-white p-6 shadow-2xl border-r border-white/10 flex flex-col">
      <div className="mb-12">
        <h1 className="text-3xl font-extrabold tracking-wide">
          Pengaduan
        </h1>

        <p className="text-sm text-cyan-200/80 mt-1">
          Smart Report System
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <button
          onClick={() => setActivePage("dashboard")}
          className={menuClass("dashboard")}
        >
          Dashboard
        </button>

        <button
          onClick={() => setActivePage("laporan")}
          className={menuClass("laporan")}
        >
          Laporan
        </button>

        {(role === "admin" || role === "super_admin") && (
          <button
            onClick={() => setActivePage("kelola-laporan")}
            className={menuClass("kelola-laporan")}
          >
            Kelola Laporan
          </button>
        )}

        {role === "super_admin" && (
          <button
            onClick={() => setActivePage("kelola-admin")}
            className={menuClass("kelola-admin")}
          >
            Kelola Admin
          </button>
        )}

        <button
          onClick={() => setActivePage("profile")}
          className={menuClass("profile")}
        >
          Profil
        </button>

        <button
          onClick={() => setActivePage("settings")}
          className={menuClass("settings")}
        >
          Pengaturan
        </button>
      </div>

      <div className="mt-auto p-4 rounded-2xl bg-white/10 border border-white/10">
        <p className="text-xs text-white/60">
          Login sebagai
        </p>

        <p className="font-bold text-cyan-200 mt-1">
          {role}
        </p>
      </div>
    </div>
  );
}