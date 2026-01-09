// index.js
require("dotenv").config();
var express = require("express");
var app = express();

// Mengaktifkan CORS (agar bisa ditest oleh FCC)
var cors = require("cors");
app.use(cors({ optionsSuccessStatus: 200 }));

// Menyajikan file statis
app.use(express.static("public"));

// Halaman utama (index.html)
app.get("/", function (req, res) {
  res.sendFile(__dirname + "/views/index.html");
});

// --- SOLUSI UTAMA ---

// Endpoint: /api/whoami
app.get("/api/whoami", function (req, res) {
  // 1. Mengambil IP Address
  // req.ip mengambil IP, kadang perlu 'trust proxy' jika di replit/gitpod
  // tapi biasanya req.ip atau req.headers['x-forwarded-for'] sudah cukup
  let ipaddress = req.ip;

  // 2. Mengambil Bahasa (Language)
  // Tersimpan di header 'accept-language'
  let language = req.headers["accept-language"];

  // 3. Mengambil Software (User Agent)
  // Tersimpan di header 'user-agent'
  let software = req.headers["user-agent"];

  // Mengembalikan respon JSON sesuai format yang diminta
  res.json({
    ipaddress: ipaddress,
    language: language,
    software: software,
  });
});

// --- AKHIR SOLUSI ---

// Menjalankan server
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
