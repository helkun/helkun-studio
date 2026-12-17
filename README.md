# Helkun Studio — Official Portfolio & App Showcase Website

Website portofolio resmi dan pusat dokumen legal (Privacy Policy & Terms of Use) untuk **Helkun Studio**, studio pengembang aplikasi utilitas Android yang berfokus pada kecepatan, keandalan *offline-first*, dan privasi pengguna.

## Struktur Proyek

```text
.
├── index.html             # Halaman utama showcase studio & 7 aplikasi Android
├── privacy-policy.html    # Kebijakan Privasi resmi (siap untuk Google Play Console)
├── terms.html             # Ketentuan Penggunaan resmi
├── assets/
│   ├── css/
│   │   └── style.css      # Sistem desain responsif (Light & Dark Mode)
│   └── js/
│       └── main.js        # Theme toggle, filter aplikasi, hash selector & copy helper
└── README.md
```

Dibangun menggunakan **HTML5 semantik**, **CSS3 modern** (Grid/Flexbox + CSS Variables), dan **Vanilla JavaScript** murni tanpa *build step* atau dependensi pihak ketiga.

---

## Link Kebijakan Privasi untuk Google Play Console

Halaman `privacy-policy.html` mendukung *hash routing* dan pemilih aplikasi otomatis. Setelah deploy, gunakan URL berikut pada kolom **Privacy Policy** di Google Play Console:

- **KasNara** (`com.helkun.kasnara`): `https://<domain-anda>/privacy-policy.html#kasnara`
- **Garantika** (`com.helkun.garantika`): `https://<domain-anda>/privacy-policy.html#garantika`
- **GeoTerra** (`com.helkun.geoterra`): `https://<domain-anda>/privacy-policy.html#geoterra`
- **GPS Camera** (`com.helkun.gpscamera`): `https://<domain-anda>/privacy-policy.html#gpscamera`
- **DocScan** (`com.helkun.docscan`): `https://<domain-anda>/privacy-policy.html#docscan`
- **NetPulse Monitor** (`id.helkun.netpulsemonitor`): `https://<domain-anda>/privacy-policy.html#netpulse`
- **NetShield** (`com.helkun.netshield`): `https://<domain-anda>/privacy-policy.html#netshield`
- **SonoraPlay** (`com.helkun.sonoraplay`) — Pemutar musik Hi-Res & video cinema offline tanpa iklan dengan playlist, equalizer, & mode PiP. ([Privacy Policy](https://helkun.github.io/helkun-studio/privacy-policy.html#sonoraplay))

---

## Panduan Deploy Cepat

### 1. Deploy ke GitHub Pages
1. Buat repositori baru di GitHub (misalnya `helkun-studio-web` atau `<username>.github.io`).
2. Unggah seluruh file di folder proyek ini ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial Helkun Studio website"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. Buka **Settings → Pages** di repositori GitHub Anda.
4. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`.
5. Klik **Save**. Situs akan aktif dalam 1–2 menit di `https://<username>.github.io/<repo>/`.

### 2. Deploy ke Vercel
1. Masuk ke [vercel.com](https://vercel.com) dan pilih **Add New… → Project**.
2. Impor repositori GitHub Anda (atau jalankan `npx vercel` dari direktori proyek).
3. Biarkan **Framework Preset** pada **Other** (karena situs statis murni tanpa build command).
4. Klik **Deploy**. Situs langsung online dengan HTTPS otomatis.

### 3. Pratinjau Lokal
Jalankan server statis sederhana dari folder proyek:
```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080` di browser.

---

## Kontak Pengembang
- **Email Resmi:** `helkun2605@gmail.com`
