# Website Portofolio — Zaskia Az Zahra (NIM 2404828)

Website portofolio interaktif bergaya **Editorial Magazine & Cyber-Engineering** menggunakan **Next.js 15 (App Router)**, **Tailwind CSS**, dan **Framer Motion**.

---

## 1. Fitur Utama
- **Desain Fusion Editorial + Interaktif (`rislantrs.me` × Referensi Editorial Poster):**
  - **2 Pilihan Mood Warna Live:** *Crimson Obsidian Mode* (Merah Crimson & Hitam Pekat) dan *Taupe Magazine Bento Mode* (Warm Editorial Magazine).
  - **4 Slot Foto Dummy Interaktif (`Pose 01 – Pose 04`):** Ilustrasi editorial beresolusi tinggi yang bisa diganti-ganti di Hero Section sebelum diganti dengan foto asli Zaskia.
- **Katalog Lengkap 18 Proyek, Simulasi & Riset Asli:**
  - **IoT & Embedded Systems (5 Proyek):** Smart Forest Fire (Karhutla) Detection, Smart Waste Bin HC-SR04, Ocean Guardian Smart Water Refill Station (ESP32 + YF-S201), IoT Weather Telemetry DHT22 Node-RED, dan Sistem Pemantauan Kualitas Air Sungai Citarum.
  - **Cybersecurity & Penetration Testing (6 Proyek):** Wireless Security WPA2-PSK Handshake Cracking & 802.11 Traffic Decryption (Aircrack-ng + Wireshark), Password Cracking & SSH Brute-Force Audit (John the Ripper, Medusa, RainbowCrack), Kriptografi File & Digital Signature (GPG & OpenSSL), SSHv2 Hardening & Key-Based Auth, Security Fundamental Audit, dan Kali Linux Multi-VM Pentest Lab.
  - **SDN & Network Engineering (4 Proyek):** Riset Jurnal JSON SINTA 3 (*Integrasi Meter Table & Dynamic ECMP pada Topologi Mesh 16 Host*), Multi-Switch OpenFlow 1.3 Testbed (OS-Ken & Mininet), Desain Jaringan K3LH SMK Negeri 1 Purwakarta (Cisco Packet Tracer), serta Pemodelan 6G Smart Manufacturing MEC.
  - **AI, Data Science & Computer Vision (3 Proyek):** Klasifikasi Email Phishing Berbasis NLP & Machine Learning (TF-IDF, SVM, Logistic Regression), Pipeline Digital Image Processing & RGB Histogram Analysis, serta Multi-Objective Decision Making (MCDM) Offloading.
- **Interactive Simulation & Pentest Lab (3 Simulator Live di Browser + 3 Dashboard HTML5 IoT):**
  1. **SDN OpenFlow 1.3 Meter Table & Dynamic ECMP Load Simulator** (Slider 8–22 Mbps terkalibrasi dengan data eksperimen paper JSON).
  2. **WPA2-PSK Handshake & Aircrack-ng Terminal Emulator**.
  3. **Ocean Guardian ESP32 Smart Water Refill Simulator** + akses langsung ke 3 file HTML5 dashboard IoT (`/demos/karhutla-dashboard.html`, `/demos/dht-weather-dashboard.html`, `/demos/smart-waste-bin-dashboard.html`).

---

## 2. Cara Menjalankan di Komputer Lokal
Buka terminal (PowerShell / VS Code Terminal) di folder `C:\Users\zaski\Website Portofolio`:

```powershell
npm run dev
```
Lalu buka **`http://localhost:3000`** di browser.

---

## 3. Cara Mengganti Foto Dummy dengan Foto Asli Zaskia
1. Siapkan 4 foto terbaik kamu (format `.jpg`, `.png`, atau `.webp`, disarankan rasio vertikal `4:5` atau cutout transparan).
2. Buat folder `C:\Users\zaski\Website Portofolio\public\photos\` dan simpan fotomu dengan nama:
   - `kia-hero-1.jpg` (Pose 01 - Editorial / Formal)
   - `kia-hero-2.jpg` (Pose 02 - Creative / Magazine)
   - `kia-lab-3.jpg` (Pose 03 - Praktikum / Lab)
   - `kia-hmst-4.jpg` (Pose 04 - Kampus / HMST)
3. Buka `src/components/DummyPortraitArt.tsx` atau tambahkan properti `photoUrl: "/photos/kia-hero-1.jpg"` pada `DUMMY_PORTRAITS` di `src/data/portfolioData.ts`.

---

## 4. Cara Deploy Gratis ke Vercel & Pasang Custom Domain Murah
1. **Upload ke GitHub:**
   ```powershell
   git init
   git add .
   git commit -m "Initial portfolio release - Zaskia Az Zahra"
   ```
   Buat repository baru di GitHub (misal `zaskia-portfolio`), lalu push.
2. **Deploy di Vercel (Gratis):**
   - Buka [https://vercel.com](https://vercel.com) dan login menggunakan akun GitHub.
   - Klik **Add New... → Project** → pilih repository `zaskia-portfolio`.
   - Framework Preset otomatis terdeteksi sebagai **Next.js**. Klik **Deploy**.
   - Dalam ~1 menit website kamu langsung aktif di `https://zaskia-portfolio.vercel.app`!
3. **Custom Domain Murah (Opsional):**
   - Kamu bisa membeli domain `.my.id` atau `.web.id` (sekitar Rp12.000–Rp25.000/tahun di Rumahweb, Niagahoster, IDCloudHost, atau Domainesia), atau klaim domain `.me` gratis 1 tahun lewat **GitHub Student Developer Pack** (menggunakan email mahasiswa `@upi.edu`).
   - Di dashboard Vercel → **Settings → Domains** → masukkan domain kamu dan arahkan A Record (`76.76.21.21`) serta CNAME (`cname.vercel-dns.com`).
