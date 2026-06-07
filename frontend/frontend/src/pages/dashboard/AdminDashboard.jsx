import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";
import toast from "react-hot-toast";
import ProfilePage from "../ProfilePage";
import SettingsPage from "../SettingsPage";

export default function AdminDashboard() {

  const [activePage, setActivePage] =
    useState("dashboard");

  const [laporan, setLaporan] =
  useState([]);

const [publicLaporan, setPublicLaporan] =
  useState([]);

const [comments, setComments] =
  useState({});

const [commentInput, setCommentInput] =
  useState({});

const [selectedLaporan, setSelectedLaporan] =
  useState(null);

  const [searchLaporan, setSearchLaporan] =
    useState("");

    const [openMenuComment, setOpenMenuComment] = useState(null);
const [editCommentId, setEditCommentId] = useState(null);
const [editCommentText, setEditCommentText] = useState("");

  const token = localStorage.getItem("token");
  const cardClass =
    "bg-white/90 backdrop-blur p-6 rounded-3xl shadow-2xl hover:shadow-blue-200 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-white";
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



  const updateStatus = async (
    id,
    status
  ) => {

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

    } catch (error) {

      console.log(error);

toast.error("Gagal update status");
    }
  };

  const deleteLaporan = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/laporan/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

toast.success("Laporan berhasil dihapus");

      getLaporan();

    } catch (error) {

      console.log(error);

toast.error("Gagal hapus laporan");
    }
  };

  useEffect(() => {

  getLaporan();
  getPublicLaporan();

}, []);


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

  const filteredLaporan = laporan.filter(
    (item) =>
      item.title
        .toLowerCase()
        .includes(searchLaporan.toLowerCase()) ||

      item.description
        .toLowerCase()
        .includes(searchLaporan.toLowerCase()) ||

      item.status
        .toLowerCase()
        .includes(searchLaporan.toLowerCase()) ||

      item.category?.name
        .toLowerCase()
        .includes(searchLaporan.toLowerCase()) ||

      item.user?.name
        .toLowerCase()
        .includes(searchLaporan.toLowerCase())
  );

  if (activePage === "profile") {
  return (
    <div className="flex">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="flex-1 min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 pt-28 p-10">

        <ProfilePage
          totalLaporan={totalLaporan}
          totalApproved={totalApproved}
          totalPending={totalPending}
        />
      </div>
    </div>
  );
}

  return (
    <div className="flex">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="fixed top-0 right-0 left-[285px] h-[80px] glass border-b border-white/20 z-50 flex items-center justify-between px-10">
  <div>
    <h1 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
      Smart Dashboard
    </h1>
  </div>

  <div className="flex items-center gap-5">
    <div className="text-right">
      <p className="text-sm text-gray-500">
        Logged in as
      </p>

      <h2 className="font-bold text-indigo-700">
        ADMIN
      </h2>
    </div>

    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg">
      A
    </div>
  </div>
</div>

<div className="flex-1 min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 bg-animate pt-28 p-10 transition-all duration-500 fade-in">
  <div className="flex justify-end mb-6">
    {activePage === "profile" && (
  <ProfilePage
    totalLaporan={totalLaporan}
    totalApproved={totalApproved}
    totalPending={totalPending}
  />
)}

{activePage === "settings" && (
  <SettingsPage />
)}
</div>

        {activePage === "dashboard" && (
          <>

            <div className="mb-10">
  <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 via-blue-600 to-green-600 bg-clip-text text-transparent drop-shadow-sm">
    Dashboard Admin
  </h1>

  <p className="text-gray-500 mt-3 text-lg">
    Kelola dan pantau laporan masyarakat secara realtime.
  </p>
</div>

            <div className="grid grid-cols-4 gap-5 mb-8">

<div className={`${cardClass} float-card hover:rotate-1 group`}>
                <h2 className="text-gray-500">
                  Total Laporan
                </h2>

                <p className="text-3xl font-bold text-blue-600">
                  {totalLaporan}
                </p>

              </div>

<div className={`${cardClass} float-card hover:rotate-1 group`}>
                <h2 className="text-gray-500">
                  Pending
                </h2>

                <p className="text-3xl font-bold text-yellow-600">
                  {totalPending}
                </p>

              </div>

<div className={`${cardClass} float-card hover:rotate-1 group`}>
                <h2 className="text-gray-500">
                  Approved
                </h2>

                <p className="text-3xl font-bold text-green-600">
                  {totalApproved}
                </p>

              </div>

<div className={`${cardClass} float-card hover:rotate-1 group`}>
                <h2 className="text-gray-500">
                  Rejected
                </h2>

                <p className="text-3xl font-bold text-red-600">
                  {totalRejected}
                </p>

              </div>

            </div>

            <div className={`${cardClass} mt-10`}>

  <h2 className="text-4xl font-extrabold text-indigo-700 mb-8">
    Laporan Public
  </h2>

  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

    {publicLaporan.map((item) => (

      <div
        key={item.id}
        className="bg-white/80 rounded-3xl p-7 shadow-xl border border-white h-fit"
      >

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
            className="w-full h-64 object-cover rounded-3xl mt-5 shadow-xl"
          />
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
className="group mt-5 flex items-center gap-3 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white px-6 py-4 rounded-2xl font-bold shadow-[0_15px_40px_rgba(59,130,246,0.35)] hover:shadow-[0_20px_50px_rgba(59,130,246,0.45)] hover:-translate-y-1 transition-all duration-300" >    📍 Lihat Maps
  </button>
)}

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

        <button
          onClick={() => {
            setSelectedLaporan(item);
            getComments(item.id);
          }}
          className="mt-6 bg-indigo-600 text-white px-5 py-3 rounded-2xl font-bold"
        >
          Lihat Komentar
        </button>

      </div>

    ))}

  </div>

</div>

          </>
        )}

        {activePage === "laporan" && (
          <>

            <h1 className="text-5xl font-extrabold text-blue-600 mb-8">
  Semua Laporan
</h1>

            <input
              type="text"
              placeholder="Cari laporan..."
className="w-full glass px-5 py-4 rounded-2xl mb-6 outline-none focus:ring-4 focus:ring-indigo-200 focus:shadow-2xl shadow-xl text-lg transition-all duration-300"
              value={searchLaporan}
              onChange={(e) =>
                setSearchLaporan(e.target.value)
              }
            />

<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredLaporan.map((item) => (

              <div
  key={item.id}
  className={`${cardClass} h-fit hover:scale-[1.01] transition-all duration-500`}
>

                  <h2 className="text-3xl font-extrabold text-slate-800">
  {item.title}
</h2>

                 <p className="text-gray-600 mt-3 leading-8 text-[17px]">
  {item.description}
</p>

                  {item.image && (

                    <img
                      src={`http://localhost:5000/uploads/${item.image}`}
                      alt="Foto laporan"
className="w-full h-[350px] object-cover rounded-2xl mt-4 shadow-2xl hover:brightness-105 transition-all duration-500"                    />

                  )}

                  {item.location && (
  <button
    onClick={() =>
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`,
        "_blank"
      )
    }

className="group mt-5 flex items-center gap-3 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white px-6 py-4 rounded-2xl font-bold shadow-[0_15px_40px_rgba(59,130,246,0.35)] hover:shadow-[0_20px_50px_rgba(59,130,246,0.45)] hover:-translate-y-1 transition-all duration-300" >  
    📍 Lihat Maps

</button>
)}

                  <div className="flex gap-3 mt-4">

                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                      {item.category?.name}
                    </span>

                    <span
  className={`px-4 py-1 rounded-full text-sm text-white font-semibold shadow-lg ${
    item.status === "approved"
      ? "bg-gradient-to-r from-green-500 to-emerald-600"
      : item.status === "rejected"
      ? "bg-gradient-to-r from-red-500 to-rose-600"
      : "bg-gradient-to-r from-yellow-400 to-orange-500"
  }`}
>
  {item.status}
</span>
                  </div>

                 <p className="text-sm text-gray-500 mt-2">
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
{item.status === "approved" ? "Disetujui:" : "Ditolak:"}    {" "}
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

  <p className="text-sm text-gray-500">
    Pelapor
  </p>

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

            <h1 className="text-5xl font-extrabold text-green-600 mb-8">
  Kelola Laporan
</h1>

            <input
              type="text"
              placeholder="Cari laporan..."
className="w-full glass px-5 py-4 rounded-2xl mb-6 outline-none focus:ring-4 focus:ring-indigo-200 focus:shadow-2xl shadow-xl text-lg transition-all duration-300"
              value={searchLaporan}
              onChange={(e) =>
                setSearchLaporan(e.target.value)
              }
            />

<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
{filteredLaporan.length === 0 ? (
<div className="glass rounded-3xl p-16 text-center shadow-2xl col-span-1 lg:col-span-2 w-full">    <div className="text-7xl mb-5">📭</div>

    <h1 className="text-3xl font-bold text-gray-700">
      Tidak ada laporan
    </h1>

    <p className="text-gray-500 mt-3">
      Data laporan belum tersedia
    </p>
  </div>
) : (
  filteredLaporan.map((item) => (

                <div
                  key={item.id}
className={`${cardClass} backdrop-blur-2xl`}                >

                  <h2 className="text-xl font-bold">
                    {item.title}
                  </h2>

                  <p className="text-gray-600 mt-2">
                    {item.description}
                  </p>

                  

                  {item.image && (

                    <img
                      src={`http://localhost:5000/uploads/${item.image}`}
                      alt="Foto laporan"
                      className="w-full h-[350px] object-cover rounded-2xl mt-4 shadow-2xl hover:shadow-blue-200 hover:scale-[1.02] transition-all duration-500"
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
className="group mt-5 flex items-center gap-3 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white px-6 py-4 rounded-2xl font-bold shadow-[0_15px_40px_rgba(59,130,246,0.35)] hover:shadow-[0_20px_50px_rgba(59,130,246,0.45)] hover:-translate-y-1 transition-all duration-300">    📍 Lihat Maps
  </button>
)}

                  <div className="mt-4 bg-slate-100/80 rounded-2xl p-4 border border-white/70">
  <p className="text-sm text-gray-500">
    Pelapor
  </p>

  <h3 className="font-bold text-slate-800 mt-1">
    {item.user?.name || "-"}
  </h3>

  <p className="text-sm text-blue-600 font-semibold mt-1">
    {item.user?.email || "-"}
  </p>
</div>

                  <p className="text-sm text-gray-500">
                    Kategori: {item.category?.name}
                  </p>

                  <div className="mt-5 flex items-center justify-between">

  <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-bold">
    {item.category?.name}
  </span>

  <span
    className={`px-5 py-2 rounded-full text-white font-bold ${
      item.status === "approved"
        ? "bg-gradient-to-r from-green-500 to-emerald-600"
        : item.status === "rejected"
        ? "bg-gradient-to-r from-red-500 to-rose-600"
        : "bg-gradient-to-r from-yellow-400 to-orange-500"
    }`}
  >
    {item.status}
  </span>

</div>

                  <div className="flex flex-wrap gap-3 mt-6">

  <button
    onClick={() =>
      updateStatus(
        item.id,
        "approved"
      )
    }
    className="bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 hover:-translate-y-1 text-white px-5 py-3 rounded-2xl transition-all duration-300 shadow-lg shadow-green-400/40 font-bold"
  >
     Approve
  </button>

  <button
    onClick={() =>
      updateStatus(
        item.id,
        "rejected"
      )
    }
    className="bg-gradient-to-r from-red-500 to-rose-600 hover:scale-105 hover:-translate-y-1 text-white px-5 py-3 rounded-2xl transition-all duration-300 shadow-lg shadow-red-400/40 font-bold"
  >
     Reject
  </button>

  <button
    onClick={() =>
      deleteLaporan(item.id)
    }
    className="bg-gradient-to-r from-slate-700 to-slate-900 hover:scale-105 hover:-translate-y-1 text-white px-5 py-3 rounded-2xl transition-all duration-300 shadow-lg shadow-slate-400/40 font-bold"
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

      </div>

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

                    {editCommentId === comment.id ? (

                      <div className="flex gap-3">

                        <input
                          value={editCommentText}
                          onChange={(e) => setEditCommentText(e.target.value)}
                          className="flex-1 bg-slate-100 px-4 py-3 rounded-xl outline-none"
                        />

                        <button
                          onClick={() =>
                            updateComment(comment.id, selectedLaporan.id)
                          }
                          className="bg-blue-600 text-white px-4 rounded-xl font-bold"
                        >
                          Simpan
                        </button>

                        <button
                          onClick={() => {
                            setEditCommentId(null);
                            setEditCommentText("");
                          }}
                          className="bg-slate-200 text-slate-700 px-4 rounded-xl font-bold"
                        >
                          Batal
                        </button>

                      </div>

                    ) : (

                      <p className="text-slate-700">
                        {comment.comment}
                      </p>

                    )}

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
  );
}