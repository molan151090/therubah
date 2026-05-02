# 🚀 Project API Produk - Jules AI Ready

## 📌 Deskripsi

Project ini adalah aplikasi backend sederhana berbasis **Node.js + Express** yang menyediakan API untuk mengelola data produk.
Repository ini disusun agar mudah dipahami oleh developer maupun AI seperti Jules untuk pengembangan lanjutan.

---

## 🎯 Tujuan Project

* Menyediakan API produk sederhana
* Menjadi dasar pengembangan fitur lanjutan
* Memudahkan integrasi dengan AI (Jules)
* Digunakan untuk testing, automation, dan eksperimen

---

## ⚙️ Teknologi yang Digunakan

* Node.js
* Express.js
* JavaScript (ES6)

---

## 📁 Struktur Folder

```
project-jules/
├── src/
│   ├── index.js        # Entry point server
│   └── app.js          # Routing dan logic utama
├── tests/              # Unit testing (opsional)
├── package.json        # Konfigurasi project
├── README.md           # Dokumentasi project
└── .github/workflows/  # CI/CD automation
```

---

## ▶️ Cara Menjalankan Project

### 1. Install dependencies

```bash
npm install
```

### 2. Jalankan server

```bash
npm start
```

### 3. Akses di browser / API client

```
http://localhost:3000
```

---

## 📡 Endpoint API

### GET /

Menampilkan status API

```
Response:
"API Jules berjalan"
```

---

### GET /products

Menampilkan daftar produk

```
Response:
[
  { "id": 1, "name": "Produk A" },
  { "id": 2, "name": "Produk B" }
]
```

---

## 🤖 Panduan untuk Jules AI

Gunakan prompt berikut untuk pengembangan otomatis:

* "Tambahkan endpoint POST /products"
* "Tambahkan validasi input produk"
* "Buat unit test untuk endpoint products"
* "Refactor code ke MVC pattern"
* "Tambahkan database MongoDB"

---

## 🔄 Workflow Pengembangan

1. Buat perubahan melalui branch baru
2. Gunakan Jules untuk generate update
3. Review Pull Request
4. Merge ke branch `main`

---

## 🧠 Catatan

* Project ini masih sederhana dan bisa dikembangkan
* Disarankan menggunakan bahasa Inggris saat memberi instruksi ke Jules
* Pastikan struktur code tetap rapi agar AI mudah memahami

---

## 📌 Roadmap (Opsional)

* [ ] Tambah fitur POST /products
* [ ] Integrasi database
* [ ] Authentication (JWT)
* [ ] Unit testing
* [ ] Deployment ke server

---

## 👨‍💻 Kontribusi

Pull Request sangat terbuka untuk pengembangan lebih lanjut.

---

## 📄 Lisensi

MIT License
