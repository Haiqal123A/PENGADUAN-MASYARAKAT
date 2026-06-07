const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");


const db = require("./config/database");
const User = require("./models/User");


const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const Category = require("./models/Category");
const Laporan = require("./models/Laporan");
const laporanRoutes = require("./routes/laporanRoutes");
const commentRoutes = require("./routes/commentRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/laporan", laporanRoutes);
app.use("/api/comments", commentRoutes);

db.authenticate()
  .then(() => {
    console.log("Database connected...");
  })
  .catch((err) => {
    console.log(err);
  });

db.sync()
  .then(() => console.log("Database synced"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("API berjalan...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running di port ${PORT}`);
});