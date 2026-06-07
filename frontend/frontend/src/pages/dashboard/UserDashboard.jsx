import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";
import ProfilePage from "../ProfilePage";
import SettingsPage from "../SettingsPage";
import toast from "react-hot-toast";

export default function UserDashboard() {

  const [image, setImage] = useState(null);

  const [laporan, setLaporan] = useState([]);
const [publicLaporan, setPublicLaporan] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [activePage, setActivePage] = useState("dashboard");
  const [comments, setComments] = useState({});
  const [commentInput, setCommentInput] = useState({});
  const [selectedLaporan, setSelectedLaporan] = useState(null);
  const [openMenuComment, setOpenMenuComment] = useState(null);
const [editCommentId, setEditCommentId] = useState(null);
const [editCommentText, setEditCommentText] = useState("");
const [location, setLocation] = useState("");


const user = {
  id: Number(localStorage.getItem("id")),
  role: localStorage.getItem("role"),
  email: localStorage.getItem("email"),
};
  const token = localStorage.getItem("token");
  const cardClass =
  "bg-white/90 backdrop-blur p-6 rounded-3xl shadow-xl hover:shadow-blue-100 hover:-translate-y-1 transition-all duration-300 border border-white glass";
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

    toast.success("Komentar dihapus");

    getComments(laporanId);

  } catch (error) {

    console.log(error);

    toast.error("Gagal hapus komentar");
  }
};

const updateComment = async (commentId, laporanId) => {
  try {
    if (!editCommentText.trim()) {
      toast.error("Komentar tidak boleh kosong");
      return;
    }

    await axios.put(
      `http://localhost:5000/api/comments/${commentId}`,
      {
        comment: editCommentText,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    toast.success("Komentar berhasil diedit");

    setEditCommentId(null);
    setEditCommentText("");
    setOpenMenuComment(null);

    getComments(laporanId);
  } catch (error) {
    console.log(error);
    toast.error("Gagal edit komentar");
  }
};
  

  const createLaporan = async (e) => {

    e.preventDefault();
    if (!title.trim()) {
  toast.error("Judul laporan wajib diisi");
  return;
}

if (!description.trim()) {
  toast.error("Deskripsi laporan wajib diisi");
  return;
}

if (!categoryId) {
  toast.error("Kategori wajib dipilih");
  return;
}

if (!image) {
  toast.error("Foto laporan wajib diupload");
  return;
}

    try {

      const formData = new FormData();

      formData.append("title", title);
      formData.append("description", description);
      formData.append("category_id", categoryId);
      formData.append("location", location);

      if (image) {

        formData.append("image", image);

      }

      await axios.post(
        "http://localhost:5000/api/laporan",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

toast.success("Laporan berhasil dibuat");
      setTitle("");
      setDescription("");
      setCategoryId("");
      setImage(null);
      setLocation("");

      getLaporan();

    } catch (error) {

      console.log(error);

toast.error("Gagal membuat laporan");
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

if (activePage === "profile") {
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
              USER
            </h2>
          </div>

          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg">
            U
          </div>
        </div>
      </div>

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
        USER
      </h2>
    </div>

    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg">
      U
    </div>

  </div>

</div>
<div className="flex-1 min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 bg-animate pt-28 p-10 transition-all duration-500 fade-in">
          {activePage !== "settings" && (
  <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
    Dashboard User
  </h1>
)}

{activePage === "dashboard" && (
  <>

<div className="mb-6">
        <div>

        <p className="text-gray-500 mt-2 text-lg">
          Dashboard Pengaduan User
        </p>

      </div>

    </div>

<div className="grid grid-cols-4 gap-6 mb-8">

  <div className={`${cardClass} float-card group`}>
<div>      <div>
        <p className="text-gray-500">Total Laporan</p>
        <h2 className="text-4xl font-extrabold text-blue-600 mt-2">
          {totalLaporan}
        </h2>
      </div>
    </div>
  </div>

  <div className={`${cardClass} float-card group`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-500">Pending</p>
        <h2 className="text-4xl font-extrabold text-yellow-500 mt-2">
          {totalPending}
        </h2>
      </div>
    </div>
  </div>

  <div className={`${cardClass} float-card group`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-500">Approved</p>
        <h2 className="text-4xl font-extrabold text-green-500 mt-2">
          {totalApproved}
        </h2>
      </div>
    </div>
  </div>

  <div className={`${cardClass} float-card group`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-500">Rejected</p>
        <h2 className="text-4xl font-extrabold text-red-500 mt-2">
          {totalRejected}
        </h2>
      </div>
    </div>
  </div>

</div>

    <form
  onSubmit={createLaporan}
  className={`${cardClass} mb-8`}
>

      <h2 className="text-2xl font-bold mb-5">
        Tambah Laporan
      </h2>

      <input
        type="text"
        placeholder="Judul laporan"
className="w-full glass px-5 py-4 rounded-2xl mb-4 outline-none focus:ring-4 focus:ring-indigo-200 focus:shadow-xl transition-all duration-300"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <textarea
        placeholder="Deskripsi laporan"
className="w-full glass px-5 py-4 rounded-2xl mb-4 outline-none focus:ring-4 focus:ring-indigo-200 focus:shadow-xl transition-all duration-300"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />


<div className="mb-4">

  <div className="flex items-center justify-between mb-3">
    <label className="font-bold text-slate-700">
      Pilih Lokasi
    </label>

    <button
      type="button"
      onClick={() =>
        window.open("https://www.google.com/maps", "_blank")
      }
      className="bg-green-500 text-white px-4 py-2 rounded-xl font-bold hover:scale-105 transition-all duration-300"
    >
      🌍 Buka Maps
    </button>
  </div>

  <input
    type="text"
    placeholder="Paste link Google Maps atau alamat lokasi"
    className="w-full glass px-5 py-4 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-200 focus:shadow-xl transition-all duration-300"
    value={location}
    onChange={(e) => setLocation(e.target.value)}
  />

  {location && (
    <button
      type="button"
      onClick={() =>
        window.open(
          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`,
          "_blank"
        )
      }
className="group mt-5 flex items-center gap-3 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white px-6 py-4 rounded-2xl font-bold shadow-[0_15px_40px_rgba(59,130,246,0.35)] hover:shadow-[0_20px_50px_rgba(59,130,246,0.45)] hover:-translate-y-1 transition-all duration-300">      📍 Preview Lokasi
    </button>
  )}

</div>

     <select
className="w-full glass px-5 py-4 rounded-2xl mb-4 outline-none focus:ring-4 focus:ring-indigo-200 focus:shadow-xl transition-all duration-300"
        value={categoryId}
        onChange={(e) =>
          setCategoryId(e.target.value)
        }
      >

        <option value="">
          Pilih kategori
        </option>

        <option value="1">
          Jalan Rusak
        </option>

        <option value="2">
          Sampah
        </option>

        <option value="3">
          Banjir
        </option>

        <option value="4">
          Kriminal
        </option>

      </select>

      <input
        type="file"
className="w-full glass px-5 py-4 rounded-2xl mb-4 outline-none focus:ring-4 focus:ring-indigo-200 focus:shadow-xl transition-all duration-300"
        onChange={(e) =>
          setImage(e.target.files[0])
        }
      />

      <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 hover:-translate-y-1 text-white px-6 py-3 rounded-2xl transition-all duration-300 shadow-lg shadow-blue-400/40 font-bold">
  Kirim Laporan
</button>

    </form>

    <div className={`${cardClass} mt-10`}>

  <h2 className="text-4xl font-extrabold text-indigo-700 mb-8">
    Laporan Public
  </h2>

<div className="grid grid-cols-2 gap-8">
    {publicLaporan.map((item) => (

      <div
        key={item.id}
className="bg-white/80 rounded-3xl p-7 shadow-xl border border-white h-fit"      >

        <div className="flex items-center justify-between">

          <div>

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
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`,
        "_blank"
      )
    }
className="group mt-5 flex items-center gap-3 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white px-6 py-4 rounded-2xl font-bold shadow-[0_15px_40px_rgba(59,130,246,0.35)] hover:shadow-[0_20px_50px_rgba(59,130,246,0.45)] hover:-translate-y-1 transition-all duration-300">    📍 Lihat Maps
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
    <h2 className="text-2xl font-bold mb-5">
      Daftar Laporan
    </h2>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">

<div className="xl:col-span-2 space-y-6">
  {laporan.map((item) => (
            <div
  key={item.id}
  className={`${cardClass} backdrop-blur-2xl hover:border-indigo-300`}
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
      className="w-full h-[350px] object-cover rounded-2xl mt-4 shadow-2xl hover:brightness-105 transition-all duration-500"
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

  <div className="flex gap-3 mt-4">

    <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold">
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

</div>

          ))}

        </div>

<div className="space-y-6">

<div className={`${cardClass} overflow-hidden relative`}>
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-400/20 rounded-full blur-3xl"></div>

    <div className="relative">


      <h2 className="text-3xl font-extrabold text-slate-800 mb-3">
        Tutorial Laporan
      </h2>

      <p className="text-gray-500 mb-6 leading-7">
        Ikuti panduan ini agar laporan kamu cepat diproses admin.
      </p>

      <div className="space-y-4">
        {[
          "Upload foto yang jelas dan sesuai kejadian.",
          "Gunakan judul laporan yang singkat dan jelas.",
          "Pilih kategori sesuai masalah yang dilaporkan.",
          "Pantau status laporan secara realtime.",
        ].map((text, index) => (
          <div
            key={index}
            className="flex gap-4 bg-white/70 rounded-2xl p-4 border border-white shadow-sm"
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
              {index + 1}
            </div>

            <p className="text-gray-600 leading-6">
              {text}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>

  <div className={`${cardClass} overflow-hidden relative`}>
    <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-green-400/20 rounded-full blur-3xl"></div>

    <div className="relative">
      <h2 className="text-3xl font-extrabold text-slate-800 mb-6">
        Statistik
      </h2>

      <div className="space-y-4">
        {[
          ["Total", totalLaporan, "text-blue-600", "bg-blue-100"],
          ["Approved", totalApproved, "text-green-600", "bg-green-100"],
          ["Pending", totalPending, "text-yellow-600", "bg-yellow-100"],
          ["Rejected", totalRejected, "text-red-600", "bg-red-100"],
        ].map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-white/70 rounded-2xl p-4 border border-white shadow-sm"
          >
            <span className="font-semibold text-slate-700">
              {item[0]}
            </span>

            <span className={`${item[2]} ${item[3]} px-4 py-2 rounded-xl font-extrabold`}>
              {item[1]}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>

</div>

</div>
</>
)}

{activePage === "settings" && (
  <SettingsPage />
)}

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

                    {comment.user?.email === localStorage.getItem("email") && (
                      <div className="relative">
                        <button
                          onClick={() =>
                            setOpenMenuComment(
                              openMenuComment === comment.id ? null : comment.id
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
                                setEditCommentId(comment.id);
                                setEditCommentText(comment.comment);
                                setOpenMenuComment(null);
                              }}
                              className="w-full text-left px-4 py-3 hover:bg-slate-100 text-slate-700 font-semibold"
                            >
                              Edit
                            </button>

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
                          onClick={() => updateComment(comment.id, selectedLaporan.id)}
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
    </div>
  );
}