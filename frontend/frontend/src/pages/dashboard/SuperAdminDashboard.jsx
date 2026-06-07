import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";
import ProfilePage from "../ProfilePage";
import SettingsPage from "../SettingsPage";
import toast from "react-hot-toast";

export default function SuperAdminDashboard() {
  const [activePage, setActivePage] = useState("dashboard");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);
  const [laporan, setLaporan] = useState([]);
  const [publicLaporan, setPublicLaporan] = useState([]);
  const [comments, setComments] = useState({});
  const [commentInput, setCommentInput] = useState({});
  const [search, setSearch] = useState("");
  const [searchLaporan, setSearchLaporan] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedLaporan, setSelectedLaporan] = useState(null);
  const [openMenuComment, setOpenMenuComment] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [location, setLocation] = useState("");

  const token = localStorage.getItem("token");

  const cardClass =
    "bg-white/90 backdrop-blur p-6 rounded-3xl shadow-2xl hover:shadow-blue-200 hover:-translate-y-1 transition-all duration-300 border border-white glass";

  const getUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/user/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(response.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const getLaporan = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/laporan",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLaporan(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getPublicLaporan = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/laporan/public/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPublicLaporan(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getComments = async (laporanId) => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/comments/${laporanId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComments((prev) => ({
        ...prev,
        [laporanId]: response.data,
      }));
    } catch (error) {
      console.log(error);
    }
  };

 const sendComment = async (laporanId) => {
  try {
    const isiKomentar = commentInput[laporanId];

    if (!isiKomentar || isiKomentar.trim() === "") {
      toast.error("Komentar tidak boleh kosong");
      return;
    }

    await axios.post(
      `http://localhost:5000/api/comments/${laporanId}`,
      {
        comment: isiKomentar,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    toast.success("Komentar berhasil dikirim");

    setCommentInput((prev) => ({
      ...prev,
      [laporanId]: "",
    }));

    getComments(laporanId);

  } catch (error) {

    console.log(error);
    toast.error("Gagal kirim komentar");

  }
};

const deleteComment = async (
  commentId,
  laporanId
) => {

  try {

    await axios.delete(
      `http://localhost:5000/api/comments/${commentId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    toast.success("Komentar berhasil dihapus");

    getComments(laporanId);

  } catch (error) {

    console.log(error);

    toast.error("Gagal hapus komentar");

  }
};

  const createAdmin = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/auth/create-admin",
        { name, email, password },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Admin berhasil dibuat");
      setName("");
      setEmail("");
      setPassword("");
      getUsers();
    } catch (error) {
      console.log(error);
      toast.error("Gagal membuat admin");
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/user/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("User berhasil dihapus");
      getUsers();
    } catch (error) {
      console.log(error);
      toast.error("Gagal hapus user");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/laporan/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(`Laporan ${status}`);
      getLaporan();
      getPublicLaporan();
    } catch (error) {
      console.log(error);
      toast.error("Gagal update status");
    }
  };

  const deleteLaporan = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/laporan/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Laporan berhasil dihapus");
      getLaporan();
      getPublicLaporan();
    } catch (error) {
      console.log(error);
      toast.error("Gagal hapus laporan");
    }
  };

  useEffect(() => {
    getUsers();
    getLaporan();
    getPublicLaporan();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      (user.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (user.email || "").toLowerCase().includes(search.toLowerCase()) ||
      (user.role || "").toLowerCase().includes(search.toLowerCase())
  );

  const filteredLaporan = laporan.filter(
    (item) =>
      (item.title || "").toLowerCase().includes(searchLaporan.toLowerCase()) ||
      (item.description || "")
        .toLowerCase()
        .includes(searchLaporan.toLowerCase()) ||
      (item.status || "").toLowerCase().includes(searchLaporan.toLowerCase()) ||
      (item.category?.name || "")
        .toLowerCase()
        .includes(searchLaporan.toLowerCase()) ||
      (item.user?.name || "")
        .toLowerCase()
        .includes(searchLaporan.toLowerCase()) ||
      (item.user?.email || "")
        .toLowerCase()
        .includes(searchLaporan.toLowerCase())
  );

  const totalUser = users.length;
  const totalAdmin = users.filter((user) => user.role === "admin").length;
  const totalSuperAdmin = users.filter(
    (user) => user.role === "super_admin"
  ).length;
  const totalUserBiasa = users.filter((user) => user.role === "user").length;

  const totalLaporan = laporan.length;
  const totalPending = laporan.filter(
    (item) => item.status === "pending"
  ).length;
  const totalApproved = laporan.filter(
    (item) => item.status === "approved"
  ).length;
  const totalRejected = laporan.filter(
    (item) => item.status === "rejected"
  ).length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
        <div className="glass px-10 py-8 rounded-3xl shadow-2xl flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-5"></div>

          <h1 className="text-2xl font-bold text-indigo-700">
            Loading Dashboard...
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className="fixed top-0 right-0 left-[285px] h-[80px] glass border-b border-white/20 z-50 flex items-center justify-between px-10">
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
          Smart Dashboard
        </h1>

        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="text-sm text-gray-500">Logged in as</p>
            <h2 className="font-bold text-indigo-700">SUPER ADMIN</h2>
          </div>

          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg">
            S
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 pt-28 p-10 transition-all duration-500 fade-in">
        {activePage === "dashboard" && (
          <>
            <div className="grid grid-cols-4 gap-6 mb-8">
              <div className={cardClass}>
                <p className="text-gray-500">Total User</p>
                <h2 className="text-4xl font-extrabold text-blue-600 mt-2">
                  {totalUser}
                </h2>
              </div>

              <div className={cardClass}>
                <p className="text-gray-500">User Biasa</p>
                <h2 className="text-4xl font-extrabold text-green-600 mt-2">
                  {totalUserBiasa}
                </h2>
              </div>

              <div className={cardClass}>
                <p className="text-gray-500">Admin</p>
                <h2 className="text-4xl font-extrabold text-yellow-600 mt-2">
                  {totalAdmin}
                </h2>
              </div>

              <div className={cardClass}>
                <p className="text-gray-500">Super Admin</p>
                <h2 className="text-4xl font-extrabold text-purple-600 mt-2">
                  {totalSuperAdmin}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-6 mb-10">
              <div className={cardClass}>
                <p className="text-gray-500">Total Laporan</p>
                <h2 className="text-4xl font-extrabold text-blue-600 mt-2">
                  {totalLaporan}
                </h2>
              </div>

              <div className={cardClass}>
                <p className="text-gray-500">Pending</p>
                <h2 className="text-4xl font-extrabold text-yellow-600 mt-2">
                  {totalPending}
                </h2>
              </div>

              <div className={cardClass}>
                <p className="text-gray-500">Approved</p>
                <h2 className="text-4xl font-extrabold text-green-600 mt-2">
                  {totalApproved}
                </h2>
              </div>

              <div className={cardClass}>
                <p className="text-gray-500">Rejected</p>
                <h2 className="text-4xl font-extrabold text-red-600 mt-2">
                  {totalRejected}
                </h2>
              </div>
            </div>

            <div className={`${cardClass} mt-10`}>
              <h2 className="text-4xl font-extrabold text-indigo-700 mb-8">
                Laporan Public
              </h2>
              

<div className="grid grid-cols-2 gap-8">
                  {publicLaporan.map((item) => (
                  <div
                    key={item.id}
className="bg-white/80 rounded-3xl p-7 shadow-xl border border-white h-fit"                  >
<div>                      <div>
                        <h2 className="text-3xl font-bold text-slate-800">
                          {item.title}
                        </h2>

                        <p className="text-gray-500 mt-2">
                          {item.description}
                        </p>

                        <p className="text-xs text-gray-400 mt-3">
  Dibuat:{" "}
  {item.created_at
    ? new Date(item.created_at).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }) +
      " • " +
      new Date(item.created_at).toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "-"}
</p>



{item.action_at && (
  <p className="text-xs text-gray-400 mt-1">
    {item.status === "approved" ? "Disetujui:" : "Ditolak:"}{" "}
    {new Date(item.action_at).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }) +
      " • " +
      new Date(item.action_at).toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      })}
  </p>
)}

                        {item.image && (
  <img
  src={`http://localhost:5000/uploads/${item.image}`}
  alt="Laporan"
  onClick={() =>
    window.open(
      `http://localhost:5000/uploads/${item.image}`,
      "_blank"
    )
  }
className="w-full h-64 object-cover rounded-3xl mt-5 shadow-2xl hover:shadow-blue-200 hover:scale-[1.02] hover:brightness-105 transition-all duration-500 cursor-pointer"/>
)}

{item.location && (
  <button
    onClick={() =>
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          item.location
        )}`,
        "_blank"
      )
    }
className="group mt-5 flex items-center gap-3 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white px-6 py-4 rounded-2xl font-bold shadow-[0_15px_40px_rgba(59,130,246,0.35)] hover:shadow-[0_20px_50px_rgba(59,130,246,0.45)] hover:-translate-y-1 transition-all duration-300"  >
    📍 Lihat Maps
  </button>
)}
                      </div>

                     
                    </div>

                    <div className="flex items-center justify-between mt-5">

  <div className="flex items-center gap-3">

    <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-bold">
      {item.category?.name}
    </span>

    <div className="flex flex-col">

      <span className="text-sm font-semibold text-gray-700">
        {item.user?.name}
      </span>

      <span className="text-xs text-gray-500">
        {item.user?.email}
      </span>

    </div>

  </div>

  <span
    className={`px-5 py-2 rounded-full text-white font-bold ${
      item.status === "approved"
        ? "bg-green-500"
        : "bg-red-500"
    }`}
  >
    {item.status}
  </span>

</div>

                    <div className="mt-7">
                      <button
  onClick={() => {
    setSelectedLaporan(item);
    getComments(item.id);
  }}
  className="bg-indigo-600 text-white px-5 py-2 rounded-xl"
>
  Lihat Komentar
</button>

                      
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activePage === "laporan" && (
          <>
            <h1 className="text-4xl font-extrabold text-blue-600 mb-8">
              Semua Laporan
            </h1>

            <input
              type="text"
              placeholder="Cari laporan..."
              className="w-full glass px-5 py-4 rounded-2xl mb-6 outline-none focus:ring-4 focus:ring-indigo-200 shadow-xl text-lg"
              value={searchLaporan}
              onChange={(e) => setSearchLaporan(e.target.value)}
            />

<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredLaporan.map((item) => (
<div
  key={item.id}
  className={`${cardClass} h-fit hover:scale-[1.01] transition-all duration-500`}
>                  <h2 className="text-3xl font-extrabold text-slate-800">
                    {item.title}
                  </h2>

                  <p className="text-gray-600 mt-3 leading-8 text-[17px]">
                    {item.description}
                  </p>

                  {item.image && (
                    <img
                      src={`http://localhost:5000/uploads/${item.image}`}
                      alt="Foto laporan"
                      className="w-full h-[350px] object-cover rounded-2xl mt-4 shadow-2xl"
                    />
                  )}

                  {item.location && (
  <button
    onClick={() =>
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`,
        "_blank"
      )
    }
className="group mt-5 flex items-center gap-3 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white px-6 py-4 rounded-2xl font-bold shadow-[0_15px_40px_rgba(59,130,246,0.35)] hover:shadow-[0_20px_50px_rgba(59,130,246,0.45)] hover:-translate-y-1 transition-all duration-300"  >
    📍 Lihat Maps
  </button>
)}

                  <div className="flex gap-3 mt-4">
                    <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm">
                      {item.category?.name}
                    </span>

                    <span
                      className={`px-4 py-1 rounded-full text-sm text-white font-semibold ${
                        item.status === "approved"
                          ? "bg-green-500"
                          : item.status === "rejected"
                          ? "bg-red-500"
                          : "bg-yellow-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-3">
  Dibuat:
  {" "}
  {item.created_at
    ? new Date(item.created_at).toLocaleString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "-"}
</p>

{item.action_at && (
  <p className="text-sm text-gray-500 mt-1">
    {item.status === "approved"
      ? "Disetujui:"
      : "Ditolak:"}
    {" "}
    {new Date(item.action_at).toLocaleString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })}
  </p>
)}

                  <div className="mt-4 bg-slate-100/80 rounded-2xl p-4 border border-white/70">
                    <p className="text-sm text-gray-500">Pelapor</p>

                    <h3 className="font-bold text-slate-800 mt-1">
                      {item.user?.name || "-"}
                    </h3>

                    <p className="text-sm text-blue-600 font-semibold mt-1 break-all">
                      {item.user?.email || "-"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activePage === "kelola-laporan" && (
          <>
            <h1 className="text-4xl font-extrabold text-green-600 mb-8">
              Kelola Laporan
            </h1>

            <input
              type="text"
              placeholder="Cari laporan..."
              className="w-full glass p-4 rounded-2xl mb-6 outline-none focus:ring-4 focus:ring-blue-200"
              value={searchLaporan}
              onChange={(e) => setSearchLaporan(e.target.value)}
            />

<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredLaporan.length === 0 ? (
<div className="glass rounded-3xl p-16 text-center shadow-2xl col-span-1 lg:col-span-2 w-full">
                    <div className="text-7xl mb-5">📭</div>

                  <h1 className="text-3xl font-bold text-gray-700">
                    Tidak ada laporan
                  </h1>

                  <p className="text-gray-500 mt-3">
                    Data laporan belum tersedia
                  </p>
                </div>
              ) : (
                filteredLaporan.map((item) => (
                  <div key={item.id} className={cardClass}>
                    <h2 className="text-3xl font-extrabold text-slate-800">
                      {item.title}
                    </h2>

                    <p className="text-gray-600 mt-2">{item.description}</p>

                    {item.image && (
                      <img
                        src={`http://localhost:5000/uploads/${item.image}`}
                        alt="Foto laporan"
className="w-full h-[350px] object-cover rounded-2xl mt-4 shadow-2xl hover:shadow-blue-200 hover:scale-[1.02] transition-all duration-500"                      />
                    )}

                    {item.location && (
  <button
    onClick={() =>
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`,
        "_blank"
      )
    }
className="group mt-5 flex items-center gap-3 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white px-6 py-4 rounded-2xl font-bold shadow-[0_15px_40px_rgba(59,130,246,0.35)] hover:shadow-[0_20px_50px_rgba(59,130,246,0.45)] hover:-translate-y-1 transition-all duration-300"  >
    📍 Lihat Maps
  </button>
)}

                    <div className="mt-4 bg-slate-100/80 rounded-2xl p-4 border border-white/70">
                      <p className="text-sm text-gray-500">Pelapor</p>

                      <h3 className="font-bold text-slate-800 mt-1">
                        {item.user?.name || "-"}
                      </h3>

                      <p className="text-sm text-blue-600 font-semibold mt-1">
                        {item.user?.email || "-"}
                      </p>
                    </div>

                    <p className="text-sm text-gray-500 mt-4">
                      Kategori: {item.category?.name}
                    </p>

                    <p className="mt-3 font-bold">Status: {item.status}</p>

                    <div className="flex gap-3 mt-5">
                      <button
                        onClick={() => updateStatus(item.id, "approved")}
                        className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-2 rounded-xl shadow-lg"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => updateStatus(item.id, "rejected")}
                        className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-5 py-2 rounded-xl shadow-lg"
                      >
                        Reject
                      </button>

                      <button
                        onClick={() => deleteLaporan(item.id)}
                        className="bg-gradient-to-r from-slate-600 to-slate-800 text-white px-5 py-2 rounded-xl shadow-lg"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {activePage === "kelola-admin" && (
          <>
            <h1 className="text-4xl font-extrabold text-purple-600 mb-8">
              Kelola Admin
            </h1>

            <form onSubmit={createAdmin} className={`${cardClass} max-w-xl`}>
              <h2 className="text-2xl font-bold mb-5">Buat Admin Baru</h2>

              <input
                type="text"
                placeholder="Nama admin"
                className="w-full glass p-4 rounded-2xl mb-4 outline-none focus:ring-4 focus:ring-blue-200"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="email"
                placeholder="Email admin"
                className="w-full glass p-4 rounded-2xl mb-4 outline-none focus:ring-4 focus:ring-blue-200"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                placeholder="Password admin"
                className="w-full glass p-4 rounded-2xl mb-4 outline-none focus:ring-4 focus:ring-blue-200"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl transition">
                Buat Admin
              </button>
            </form>

            <div className={`${cardClass} mt-8`}>
              <h2 className="text-2xl font-bold mb-5">Daftar User</h2>

              <input
                type="text"
                placeholder="Cari user..."
                className="w-full glass p-4 rounded-2xl mb-5 outline-none focus:ring-4 focus:ring-blue-200"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <table className="w-full overflow-hidden rounded-3xl shadow-2xl glass">
                <thead>
                  <tr className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white">
                    <th className="border p-3 text-left">ID</th>
                    <th className="border p-3 text-left">Nama</th>
                    <th className="border p-3 text-left">Email</th>
                    <th className="border p-3 text-left">Role</th>
                    <th className="border p-3 text-left">Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user, index) => (
                    <tr
                      key={user.id}
                      className="hover:bg-indigo-50 transition"
                    >
                      <td className="border p-3">{index + 1}</td>
                      <td className="border p-3">{user.name}</td>
                      <td className="border p-3">{user.email}</td>

                      <td className="border p-3">
                        <span
                          className={`px-3 py-1 rounded-full text-white text-sm ${
                            user.role === "super_admin"
                              ? "bg-purple-600"
                              : user.role === "admin"
                              ? "bg-yellow-500"
                              : "bg-blue-500"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td className="border p-3">
                        <button
                          onClick={() => deleteUser(user.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activePage === "profile" && (
          <ProfilePage
            totalLaporan={totalLaporan}
            totalApproved={totalApproved}
            totalPending={totalPending}
          />
        )}

        {activePage === "settings" && <SettingsPage />}

{selectedLaporan && (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999] flex items-center justify-center p-6">
    <div className="bg-white rounded-[35px] shadow-2xl w-full max-w-3xl max-h-[85vh] overflow-hidden">

      <div className="p-7 border-b flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-800">
            Komentar
          </h2>

          <p className="text-gray-500">
            {selectedLaporan.title}
          </p>
        </div>

        <button
          onClick={() => setSelectedLaporan(null)}
          className="w-11 h-11 rounded-full bg-slate-100 hover:bg-red-100 text-slate-600 hover:text-red-500 font-bold"
        >
          ✕
        </button>
      </div>

      <div className="p-7 overflow-y-auto max-h-[52vh] space-y-4">

        {comments[selectedLaporan.id]?.length > 0 ? (

          comments[selectedLaporan.id].map((comment) => (

            <div
              key={comment.id}
              className="bg-slate-50 rounded-3xl p-5 border border-slate-100"
            >

              <div className="flex items-start gap-4">

                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg">
                  {comment.user?.name?.charAt(0).toUpperCase()}
                </div>

                <div className="flex-1">

                  <div className="flex items-start justify-between w-full">

                    <div>

                      <div className="flex items-center gap-2 flex-wrap">

                        <h3 className="font-bold text-slate-800">
                          {comment.user?.name || "Unknown"}
                        </h3>

                        <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-bold uppercase">
                          {comment.user?.role || "-"}
                        </span>

                      </div>

                      <p className="text-sm text-gray-500">
                        {comment.user?.email || "-"}
                      </p>

                      <p className="text-xs text-gray-400 mt-1">
                        {comment.created_at
                          ? new Date(comment.created_at).toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }) +
                            " • " +
                            new Date(comment.created_at).toLocaleTimeString("id-ID", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "-"}
                      </p>

                    </div>

                    {(
                      comment.user?.email === localStorage.getItem("email") ||
                      localStorage.getItem("role") === "admin" ||
                      localStorage.getItem("role") === "super_admin"
                    ) && (

                      <div className="relative">

                        <button
                          onClick={() =>
                            setOpenMenuComment(
                              openMenuComment === comment.id
                                ? null
                                : comment.id
                            )
                          }
                          className="w-9 h-9 rounded-full hover:bg-slate-200 text-slate-600 font-bold"
                        >
                          ⋯
                        </button>

                        {openMenuComment === comment.id && (

                          <div className="absolute right-0 mt-2 w-36 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50">

                            <button
                              onClick={() => {
                                deleteComment(comment.id, selectedLaporan.id);
                                setOpenMenuComment(null);
                              }}
                              className="w-full text-left px-4 py-3 hover:bg-red-50 text-red-600 font-semibold"
                            >
                              Hapus
                            </button>

                          </div>

                        )}

                      </div>

                    )}

                  </div>
<div className="mt-4 bg-white rounded-2xl px-4 py-3">
  <p className="text-slate-700">
    {comment.comment}
  </p>
</div>



                </div>

              </div>

            </div>

          ))

        ) : (

          <p className="text-center text-gray-400 py-10">
            Belum ada komentar
          </p>

        )}

      </div>

      <div className="p-6 border-t flex gap-3 bg-white">

        <input
          type="text"
          placeholder="Tulis komentar..."
          value={commentInput[selectedLaporan.id] || ""}
          onChange={(e) =>
            setCommentInput((prev) => ({
              ...prev,
              [selectedLaporan.id]: e.target.value,
            }))
          }
          className="flex-1 bg-slate-100 px-5 py-4 rounded-2xl outline-none"
        />

        <button
          onClick={() => sendComment(selectedLaporan.id)}
          className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-7 rounded-2xl font-bold"
        >
          Kirim
        </button>

      </div>

    </div>
  </div>
)}
      </div>
    </div>
  );
}