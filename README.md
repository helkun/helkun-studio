# Helkun Studio — Official Portfolio & App Showcase Website

Website portofolio resmi dan pusat dokumen legal (Privacy Policy & Terms of Use) untuk **Helkun Studio**, studio pengembang aplikasi utilitas Android yang berfokus pada kecepatan, keandalan *offline-first*, dan privasi pengguna.

🌐 **Live Website:** [https://helkun.github.io/helkun-studio/](https://helkun.github.io/helkun-studio/)

## Struktur Proyek

```text
.
├── index.html             # Halaman utama showcase studio & 8 aplikasi Android
├── privacy-policy.html    # Kebijakan Privasi resmi (siap untuk Google Play Console)
├── terms.html             # Ketentuan Penggunaan resmi
├── assets/
│   ├── css/
│   │   └── style.css      # Sistem desain responsif (Light & Dark Mode)
│   ├── icons/             # Ikon resmi 8 aplikasi Android (PNG teroptimasi 256×256)
│   └── js/
│       └── main.js        # Theme toggle, filter aplikasi, hash selector & copy helper
└── README.md
```

Dibangun menggunakan **HTML5 semantik**, **CSS3 modern** (Grid/Flexbox + CSS Variables), dan **Vanilla JavaScript** murni tanpa *build step* atau dependensi pihak ketiga.

---

## Link Kebijakan Privasi untuk Google Play Console

Halaman `privacy-policy.html` mendukung *hash routing* dan pemilih aplikasi otomatis. Gunakan URL berikut pada kolom **Privacy Policy** di Google Play Console:

- **KasNara** (`com.helkun.kasnara`): `https://helkun.github.io/helkun-studio/privacy-policy.html#kasnara`
- **Garantika** (`com.helkun.garantika`): `https://helkun.github.io/helkun-studio/privacy-policy.html#garantika`
- **GeoTerra** (`com.helkun.geoterra`): `https://helkun.github.io/helkun-studio/privacy-policy.html#geoterra`
- **GPS Camera** (`com.helkun.gpscamera`): `https://helkun.github.io/helkun-studio/privacy-policy.html#gpscamera`
- **DocScan** (`com.helkun.docscan`): `https://helkun.github.io/helkun-studio/privacy-policy.html#docscan`
- **NetPulse Monitor** (`id.helkun.netpulsemonitor`): `https://helkun.github.io/helkun-studio/privacy-policy.html#netpulse`
- **NetShield** (`com.helkun.netshield`): `https://helkun.github.io/helkun-studio/privacy-policy.html#netshield`
- **SonoraPlay** (`com.helkun.sonoraplay`): `https://helkun.github.io/helkun-studio/privacy-policy.html#sonoraplay`

---

## Panduan Deploy Cepat

### 1. Deploy ke GitHub Pages
1. Pastikan seluruh file berada di repositori publik `helkun/helkun-studio` pada branch `main`.
2. Buka **Settings → Pages** di repositori GitHub Anda.
3. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`.
4. Klik **Save**. Situs aktif dalam 1–2 menit di `https://helkun.github.io/helkun-studio/`.

### 2. Pratinjau Lokal
Jalankan server statis sederhana dari folder proyek:
```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080` di browser.

---

## Kontak Pengembang
- **Email Resmi:** `helkun2605@gmail.com`
