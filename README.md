# Salman Mustapa, S.Kom. — Personal Portfolio

[![GitHub Profile](https://img.shields.io/badge/GitHub-salman--mustapa-059669?style=flat&logo=github)](https://github.com/salman-mustapa)
[![Website](https://img.shields.io/badge/Website-salman--mustapa.my.id-0284c7?style=flat)](https://salman-mustapa.my.id)

Situs portofolio resmi **Salman Mustapa, S.Kom.** — **L1 Security Engineer** di PT Dikstra Cipta Solusi (2025–sekarang, operasional XDR **SentinelOne & CrowdStrike**), praktisi **Linux, MikroTik & Cisco Networking**, pengembang **Full-Stack Laravel**, pemegang **3 Hak Cipta HAKI RI**, sekaligus Founder **SAMRIFA** ([samrifa.com](https://samrifa.com), berdiri Februari 2026).

---

## Ringkasan Fitur

- **Profil Profesional & Karier**: Menampilkan pengalaman L1 Security Engineer (SOC / XDR), latar belakang Linux & jaringan, 3 sertifikat HAKI Kemenkumham RI, serta katalog 32+ repositori publik pilihan (*Server Guardian Monitor*, *RumahCam*, *RumahHub*, *RumahTV*, *NetMon*, *Lapak POS*, dll.).
- **Halaman Detail Proyek & Artikel Teknikal**: Penjelasan arsitektur mendalam untuk setiap proyek unggulan serta artikel blog teknikal native di domain `salman-mustapa.my.id` dengan navigasi SPA-style yang bersih tanpa fragment `/index.html#`.
- **Dual Jalur Kontak WhatsApp**:
  - **Diskusi Pribadi Langsung**: Redirect langsung ke WhatsApp pribadi untuk kolaborasi atau diskusi santai.
  - **Ajukan Proyek (Integrasi Database + AI SAMRIFA)**: Formulir modal chat menyimpan permintaan ke database, meneruskan ke Leads CRM, dan memicu balasan WhatsApp otomatis melalui gateway AI SAMRIFA.
- **Desain Zoom-Safe, Responsif & SEO/GEO/AI Discovery**: Layout desktop konsisten saat zoom-out, animasi scroll reveal halus (`prefers-reduced-motion` aware), Schema.org JSON-LD `@graph`, Open Graph, `sitemap.xml`, `robots.txt`, `llms.txt`, dan `llms-full.txt`.

## Struktur File

```text
├── assets/
│   ├── app.js          # Data profil, detail proyek, artikel teknikal & integrasi form WA/CRM
│   ├── main.css        # Sistem desain, tipografi fluid, animasi reveal & responsif
│   └── ...             # Gambar ilustrasi proyek & aset profil
├── index.html          # Beranda portofolio
├── detail.html         # Halaman detail proyek dinamis
├── blog-detail.html    # Halaman artikel teknikal
├── llms.txt            # Ringkasan profil untuk AI search discovery
├── llms-full.txt       # Dokumentasi lengkap profil untuk AI crawlers
├── sitemap.xml         # Peta situs SEO
└── robots.txt          # Kebijakan crawling mesin pencari
```

## Deployment (Hostinger)

```bash
git push origin main
ssh hostinger "~/bin/deploy-app.sh portfolio"
```
