(function () {
    'use strict';

    window.PORTFOLIO_DATA = {
        skillGroups: [
            {
                title: 'Keamanan Endpoint (Tools XDR)',
                icon: 'shield-alert',
                items: [
                    'SentinelOne (Monitoring Alert, Policy, Containment)',
                    'CrowdStrike Falcon (Monitoring & Isolasi Endpoint)',
                    'Wazuh (SIEM / XDR Open-Source)',
                    'Host Firewall Blocking & Triage Insiden L1',
                    'Instalasi, Upgrade & Troubleshooting Agent Server'
                ]
            },
            {
                title: 'Server & Administrasi Linux',
                icon: 'server',
                items: [
                    'Linux Debian & Ubuntu (CLI / Shell Admin)',
                    'Pengelolaan Linux VPS & Server Produksi Lokal',
                    'Windows Server (Setup & Perawatan Agent XDR)',
                    'Nginx & Apache Reverse Proxy + SSL/TLS',
                    'Docker Self-Hosted & Backup Server Rutin'
                ]
            },
            {
                title: 'Full-Stack Web (Laravel Framework)',
                icon: 'code-2',
                items: [
                    'PHP & Laravel Framework (Stack Utama)',
                    'Frontend Web (Blade, Livewire, Tailwind CSS)',
                    'MySQL & Perancangan Database Relasional',
                    'REST API, Integrasi Payment/WA & Git Workflow',
                    'Node.js / Express.js & EMQX MQTT (Proyek Kontrak)'
                ]
            },
            {
                title: 'Jaringan MikroTik & Cisco',
                icon: 'network',
                items: [
                    'MikroTik (Routing, PPPoE, Hotspot / RT-RW Net)',
                    'Konfigurasi & Dasar Jaringan Cisco (Routing/Switching)',
                    'Integrasi MikroTik RouterOS API & Billing (NetMon)',
                    'TCP/IP, DNS/DHCP & Tailscale Private Mesh VPN',
                    'Troubleshooting Jaringan, Server & CCTV'
                ]
            }
        ],

        certifications: [
            { year: '2025 – 2026', items: ['SentinelOne University — Operasional Endpoint & XDR', 'CrowdStrike University — Platform Falcon XDR', 'Prinsip Pemrograman SOLID & Dasar Java — Dicoding'] },
            { year: '2024', items: ['Operator Komputer Madya — BNSP', 'Microsoft Office 365 — Pijar Mahir'] },
            { year: '2023', items: ['Junior Network Administrator — BNSP', 'Fundamental Linux, MikroTik & Cisco — ID-Networkers', 'Belajar Dasar AWS Cloud — Dicoding'] }
        ],

        education: [
            {
                year: '2018 – 2023',
                title: 'S1 Sistem Informasi (S.Kom.)',
                institution: 'Universitas Negeri Gorontalo',
                desc: 'IPK 3,43 — Ketua Divisi Networking Kelompok Studi Linux (KSL). Skripsi Sistem Sarana & Prasarana Lab FT UNG terdaftar HAKI RI 2023.'
            },
            {
                year: '2015 – 2018',
                title: 'Teknik Komputer & Jaringan (TKJ)',
                institution: 'SMK Negeri 4 Kota Gorontalo',
                desc: 'Nilai Uji Kompetensi 90 — Peserta LKS 2018 Bidang Linux System Administration (Debian), routing MikroTik, dan dasar Cisco.'
            }
        ],

        experience: [
            {
                year: 'Agu 2025 – Sekarang',
                title: 'L1 Security Engineer',
                company: 'PT Dikstra Cipta Solusi — Onsite Klien Sektor Perbankan',
                desc: 'Menangani pemantauan dan operasional keamanan endpoint harian untuk ±100 server produksi Windows dan Linux menggunakan tools XDR SentinelOne (±50 server) dan CrowdStrike Falcon (±50 server): pengecekan alert, triage awal, isolasi/containment, instalasi & upgrade agent, penyesuaian policy, firewall blocking, serta pelaporan rutin.'
            },
            {
                year: 'Feb 2026 – Sekarang',
                title: 'Founder & Full-Stack Laravel Developer',
                company: 'PT SAMRIFA STUDIO TEKNOLOGI (Perusahaan Resmi — samrifa.com)',
                desc: 'Mendirikan dan menjalankan perusahaan perangkat lunak berbadan hukum PT Perorangan sejak Februari 2026. Membangun aplikasi web full-stack menggunakan Laravel framework (NetMon, Catet Aja POS, Lapak, SakuBio), layanan web bisnis custom, serta pengelolaan server Linux VPS.'
            },
            {
                year: 'Mar – Nov 2026',
                title: 'Software Developer — Backend & Frontend (Kontrak / Remote)',
                company: 'PT Mesin Kantong Ajaib (Mantiq)',
                desc: 'Proyek kontrak remote: membangun API backend Node.js/Express.js dengan integrasi EMQX MQTT untuk proyek smart home IoT NETRA Home (autentikasi perangkat, rute perintah, validasi peran), serta mengembangkan modul frontend aplikasi ERP internal.'
            },
            {
                year: 'Jan 2022 – Des 2024',
                title: 'Network & Infrastructure Support',
                company: 'Dinas Komunikasi & Informatika Kabupaten Bone Bolango',
                desc: 'Menangani dukungan lapangan dan on-call lintas OPD untuk perbaikan jaringan MikroTik/TCP-IP, instalasi & perawatan server lokal Linux, pemasangan CCTV, serta membangun SILET (terdaftar HAKI Kemenkumham RI 2021).'
            },
            {
                year: 'Jan 2022 – Des 2024',
                title: 'IT Support & Internal Web Developer',
                company: 'Dinas Kesehatan Kota Gorontalo',
                desc: 'Menangani IT Support harian (instalasi OS Windows/Linux, perbaikan perangkat, gangguan jaringan kantor) sekaligus membangun aplikasi web internal pengelolaan data pegawai dan pelaporan imunisasi.'
            },
            {
                year: '2019 – 2023',
                title: 'Asisten Laboratorium Komputer',
                company: 'Teknik Informatika — Universitas Negeri Gorontalo',
                desc: 'Mengelola server lokal laboratorium, perawatan jaringan komputer praktikum, serta pemantauan sistem CCTV kampus.'
            }
        ],

        projects: [
            {
                id: 'server-guardian',
                title: 'Guardian SOC & Server Monitor',
                badge: 'Open Source',
                categories: ['security', 'selfhosted'],
                year: '2026',
                icon: 'shield-check',
                image: '/assets/projects/server-guardian.webp',
                imageCaption: 'Ilustrasi arsitektur Guardian SOC: sensor kernel real-time, storyline proses DFIR, threat intel 31k+ IOC, dan vault bukti terenkripsi.',
                stackShort: ['Python 3 Stdlib', 'SQLite WAL', 'inotify + auditd', 'AES-256'],
                desc: 'Active EDR, DFIR Storyline Console, Anti-Ransomware Canary, Anti-Lateral Movement, dan Server Guardian untuk Linux & Docker (~18 MiB RAM, 0 dependensi eksternal).',
                overview: 'Guardian SOC & Server Monitor dibangun khusus untuk server produksi Linux & Docker berkapasitas terbatas (~18 MiB RAM, tanpa kontainer tambahan dan tanpa dependensi pip eksternal) namun membutuhkan visibilitas insiden layaknya konsol enterprise.\n\nSeluruh sensor bekerja berjenjang mulai dari kernel inotify (< 50 ms) pada direktori rawan seperti /tmp, /dev/shm, dan /var/www, jebakan file Anti-Ransomware Canary, pencatat eksekusi kilat kernel auditd (< 0,1 detik), hingga pemindai keamanan 1-menit untuk proses, C2, serangan web, siklus kontainer Docker, FIM, dan SSH.',
                architecture: [
                    { step: '01 · Detection Sensors', detail: 'Kernel inotify (<50 ms), Anti-Ransomware Canary + Burst Brake, Lateral Movement/Escape Guard, auditd execve (<0.1s), dan 1-Min Security Cron.' },
                    { step: '02 · DFIR & Intelligence Engine', detail: 'Multi-Layer De-Obfuscator (Bash/PHP/Node/Python/PowerShell), Freeze-Before-Kill (SIGSTOP → /proc RAM Capture → SIGKILL), 31k+ IOC Threat Intel lokal, dan Host Anti-Lockout Guard.' },
                    { step: '03 · Local Evidence Store', detail: 'SQLite WAL (soc_incidents.db), bundel forensik per kasus (JSON + Markdown + binary yang diselamatkan), dan Quarantine Vault (chmod 000).' },
                    { step: '04 · Web Console & Telegram', detail: 'Guardian SOC Web UI (:8099) dengan Draggable Storyline Graph, ekspor ZIP sampel aman (pw: infected), alert Telegram 3x retry, dan backup malam AES-256.' }
                ],
                features: [
                    { title: 'Real-Time Kernel inotify (< 50 ms)', detail: 'Menangkap webshell, ekstensi ganda (.php.xlsx), polyglot, hingga dropper di /tmp, /dev/shm, dan /var/www lalu langsung mengarantina chmod 000 + membuat Storyline Case.' },
                    { title: 'Anti-Ransomware Canary & Burst Brake', detail: 'Menanam umpan tersembunyi (.00_aaa_guardian_canary.*) dan memantau lonjakan enkripsi (.locked/.enc/.crypt); langsung membekukan proses via SIGSTOP → DFIR → SIGKILL.' },
                    { title: 'Multi-Layer Payload De-Obfuscator', detail: 'Mendekode berlapis evasion Bash ($IFS, octal, hex, reversed base64), PHP eval/gzinflate/rot13, Node2Shell/React2Shell, Python zlib/hex, hingga PowerShell -EncodedCommand dengan Risk Score 0–100.' },
                    { title: 'Local Public Threat Intel (31k+ IOCs)', detail: 'Sinkron harian otomatis tanpa API key dari 6 feed publik: CINS Army (~15k IP), Spamhaus DROP (~1.76k CIDR), Emerging Threats, Feodo Tracker, URLhaus (~2.5k domain), dan Phishing Army (~10k domain) dengan lookup < 2 ms.' },
                    { title: 'Anti-Tamper Self-Defense 4 Lapis', detail: 'Daemon dan cron saling membangkitkan, membunuh perintah pkill/crontab -r (T1562.001), serta melindungi skrip inti dengan Self-FIM SHA-256 dan kunci chattr +i.' },
                    { title: 'Web Console (:8099) & Safe DFIR ZIP', detail: 'Antarmuka light-mode dengan grafik storyline interaktif, log kontainer di sidebar, serta unduhan sampel malware berpassword ZIP (pw: infected) standar DFIR.' }
                ],
                specs: [
                    { label: 'Runtime & Footprint', value: 'Python 3 Standard Library · ~18 MiB RAM · 0 Extra Containers' },
                    { label: 'Storage & Database', value: 'SQLite WAL + Forensic Bundles + chmod 000 Quarantine Vault' },
                    { label: 'Threat Intel Offline', value: '31.000+ IOCs (6 Public Feeds, ~4,4 MB SQLite, < 2 ms lookup)' },
                    { label: 'Pengujian Otomatis', value: '34 Automated Unit & Integration Tests (unittest)' },
                    { label: 'Backup & Notifikasi', value: 'Telegram 3x Retry + Offline Queue + Nightly AES-256 Backup' }
                ],
                quickStart: `git clone https://github.com/salman-mustapa/server-guardian-monitor.git\ncd server-guardian-monitor\nbash install.sh\npython3 soc_web.py --set-password 'StrongPassword'\nsudo bash setup-auditd-soc.sh\nsudo bash harden-self-defense.sh lock`,
                tech: 'Python 3 Standard Library, SQLite WAL, Kernel inotify & auditd, Docker API, Fail2Ban, AES-256, Telegram Bot',
                role: 'Creator & L1 Security Engineer',
                liveUrl: 'https://github.com/salman-mustapa/server-guardian-monitor',
                liveLabel: 'Buka Repo GitHub',
                articleSlug: 'server-guardian-l1-soc',
                challenges: [
                    'Freeze-Before-Kill DFIR (SIGSTOP → /proc → SIGKILL): Membekukan proses mencurigakan di RAM terlebih dulu agar bukti pohon proses, binary terhapus, file descriptor, dan socket terekam utuh sebelum dimatikan.',
                    'Anti-Tamper Self-Defense 4 Lapis: Mencegah malware atau ransomware mematikan pertahanan lewat proteksi mutual watchdog antara cron dan systemd serta kunci file immutable (chattr +i).',
                    'Host Anti-Lockout Guard: Hanya mem-pause satu kontainer Docker bermasalah (reversibel lewat UI/CLI) tanpa pernah memutus jaringan host, SSH, Tailscale, atau database produksi inti.'
                ],
                references: [
                    { label: 'Repository GitHub Resmi (README & 34 Unit Tests)', url: 'https://github.com/salman-mustapa/server-guardian-monitor' },
                    { label: 'Artikel Bedah Arsitektur Guardian SOC', url: '/artikel/server-guardian-l1-soc', internal: true }
                ]
            },
            {
                id: 'rumahcam',
                title: 'RumahCam CCTV VMS 24/7',
                badge: 'Open Source',
                categories: ['selfhosted', 'security'],
                year: '2026',
                icon: 'video',
                image: '/assets/projects/rumahcam.svg',
                imageCaption: 'Skema RumahCam VMS: dinding multi-kamera 1–64 layar, go2rtc Hot Keyframe Cache <0,5 detik, audio 2-arah V380/ONVIF, dan akses aman Tailscale.',
                stackShort: ['Docker', 'go2rtc', 'WebRTC / MSE', 'V380 + ONVIF', 'Tailscale'],
                desc: 'VMS / NVR CCTV self-hosted berbasis Docker untuk 1–64 kamera dengan live realtime (< 0,3–0,8 detik), rekaman MP4 24/7 (+faststart), suara 2-arah V380 & ONVIF, dan akses aman Tailscale.',
                overview: 'RumahCam menggantikan NVR berbayar dan langganan cloud dengan sistem manajemen video (VMS) self-hosted ringan berbasis Docker untuk memantau 1 hingga 64 kamera CCTV sekaligus secara realtime.\n\nDengan menggabungkan bridge dekoder V380 (mendukung firmware v3/v31/v32 port 8800), dukungan kamera IP standar RTSP/ONVIF (port 554: Tapo, Ezviz, Hikvision, Dahua, Reolink, Bardi), engine go2rtc Hot Keyframe Cache, dan perekam FFmpeg tanpa re-encode (-c:v copy), RumahCam tetap ringan di server RAM 4–8 GB serta dapat diakses jarak jauh via Tailscale tanpa membuka port ke internet publik.',
                architecture: [
                    { step: '01 · Multi-Protocol Camera Ingest', detail: 'Kamera Wi-Fi V380 (:8800, termasuk patch deviceVersion=31) lewat cctv-v380-decoder dan kamera IP RTSP/ONVIF (:554) masuk sebagai 1 koneksi tunggal per kamera.' },
                    { step: '02 · go2rtc Hot Keyframe Cache', detail: 'Menjaga keyframe tetap hangat di RAM 24/7 dengan fallback 3 lapis otomatis: WebRTC (< 0,5 detik) → MSE WebSocket (< 1 detik) → Low-Latency HLS.' },
                    { step: '03 · Portal VMS & FFmpeg 24/7', detail: 'cctv-portal (:8090 HTTP / :8443 HTTPS bawaan) merekam segmen MP4 per 15 menit secara crash-safe lalu auto-remux +faststart (< 1 detik) agar seek/playback instan.' },
                    { step: '04 · Secure Access & Alerts', detail: 'Akses privat via LAN & Tailscale tanpa port-forwarding, PIN Admin opsional untuk pengaturan (keluarga tetap read-only), serta ringkasan teks Telegram otomatis.' }
                ],
                features: [
                    { title: 'Multi-Kamera Wall (1 sampai 64 Layar)', detail: 'Tata letak fleksibel 1 · 4 (2×2) · 8 · 16 (4×4) · 36 (6×6) · 64 (8×8) dengan paginasi, plus klik 2× (double-click/double-tap) untuk masuk Single View kamera beserta arsip rekamannya.' },
                    { title: 'Zoom Digital 1.0× – 6.0× & Fullscreen FAB', detail: 'Mendukung mouse wheel, click-and-drag pan, dan cubit layar (pinch-to-zoom) di HP. Saat Fullscreen, muncul panel glass FAB berisi PTZ D-Pad, Zoom, Suara, Bicara 2-Arah, Lampu, Mode Malam, Sirene 10d, & Ambil Foto.' },
                    { title: 'Suara 2-Arah Jernih (V380 & ONVIF) + HTTPS :8443', detail: 'Walkie-talkie 2-arah V380 memakai bandpass filter 180–3400 Hz, IMA-ADPCM sinkron 27,10 dB SNR, dan enkripsi AES-128-ECB libcrypto tanpa memutus video live; ONVIF memakai WebRTC full-duplex backchannel. Dilengkapi HTTPS TLS SAN :8443 bawaan.' },
                    { title: 'Ganti Password Kamera via ONVIF & Auto-Discovery LAN', detail: 'Panel ubah password perangkat kamera IP standar lewat perintah ONVIF tds:SetUser (WS-Security PasswordDigest), plus auto-scan jaringan LAN setiap 2 menit pada port 8800 & 554.' },
                    { title: 'Rekaman 24/7 +faststart & Retensi Otomatis', detail: 'Merekam potongan MP4 15 menit tanpa re-encode (-c:v copy, ~80–120 MB RAM/kamera), mendukung HTTP Range 206 untuk seek mulus, serta pembersihan otomatis berdasarkan batas hari (7 hari) dan kapasitas (50 GB).' },
                    { title: '15+ Endpoint REST API & WebSocket Talkback', detail: 'Menyediakan API lengkap /api/status, /api/cameras, /api/cameras/<id>/talk/ws, kontrol PTZ/lampu/sirene, discovery LAN, hingga playback & unduh rekaman dengan perlindungan tanpa pernah mengembalikan password kamera.' }
                ],
                specs: [
                    { label: 'Kapasitas Wall & Footprint', value: '1–64 Layar (8×8) · ~80–120 MB RAM & ~0,7 Mbps per kamera HD' },
                    { label: 'Latensi & Streaming', value: 'WebRTC < 0,5s → MSE < 1s → Low-Latency HLS (go2rtc Hot Cache)' },
                    { label: 'Protokol Kamera', value: 'Wi-Fi V380 (:8800, v3/v31/v32) & IP RTSP/ONVIF (:554)' },
                    { label: 'Keamanan & Akses', value: 'HTTPS SAN :8443, Proxy wss://, PIN Admin, Tailscale (Zero Port Forward)' },
                    { label: 'Rekaman & Retensi', value: 'MP4 15 menit (-c:v copy +faststart), Auto-Cleanup 7 Hari / 50 GB' }
                ],
                quickStart: `git clone https://github.com/salman-mustapa/rumahcam.git\ncd rumahcam && cp .env.example .env && chmod 600 .env\ndocker compose build v380-decoder\ndocker compose build cctv-portal\ndocker compose up -d\n# Buka http://<LAN_IP>:8090 atau https://<LAN_IP>:8443 (Mic 2-Arah)`,
                tech: 'Docker Compose, go2rtc, FFmpeg (-c:v copy +faststart), WebRTC/MSE, V380 Protocol, ONVIF SetUser, Tailscale',
                role: 'Creator & Linux/Systems Developer',
                liveUrl: 'https://github.com/salman-mustapa/rumahcam',
                liveLabel: 'Buka Repo GitHub',
                articleSlug: 'rumahcam-webrtc-vms',
                challenges: [
                    '1 Koneksi Kamera untuk Live + Recorder: FFmpeg recorder menarik stream lokal dari go2rtc (:8556) sehingga kamera Wi-Fi murah tidak drop akibat terlalu banyak koneksi dan live di browser terbuka dalam < 0,5 detik.',
                    'Audio 2-Arah Tanpa Kresek di V380: Menerapkan bandpass filter 180–3400 Hz, encoder IMA-ADPCM sinkron (27,10 dB SNR), dan enkripsi AES-128-ECB libcrypto agar suara keluar jernih dan ikut terekam di arsip 24/7.',
                    'Kompatibilitas Firmware V380 v31: Menyertakan patch khusus (patches/v31-stream.patch) di atas V380Decoder saat Docker build agar kamera firmware baru (deviceVersion=31 / comm=20) stabil.'
                ],
                references: [
                    { label: 'Repository GitHub RumahCam (README, REST API & Unit Tests)', url: 'https://github.com/salman-mustapa/rumahcam' },
                    { label: 'Engine Realtime go2rtc (AlexxIT/go2rtc)', url: 'https://github.com/AlexxIT/go2rtc' },
                    { label: 'Artikel Bedah Arsitektur RumahCam WebRTC', url: '/artikel/rumahcam-webrtc-vms', internal: true }
                ]
            },
            {
                id: 'sentinelone',
                title: 'Keamanan Endpoint Server: SentinelOne & CrowdStrike',
                badge: 'Pekerjaan Aktif',
                categories: ['security'],
                year: 'Agu 2025 – Sekarang',
                icon: 'shield-alert',
                image: '/assets/projects/xdr-ops.webp',
                imageCaption: 'Visualisasi operasional harian L1 Security Engineer menggunakan tools XDR SentinelOne & CrowdStrike pada ±100 server produksi Windows dan Linux.',
                stackShort: ['SentinelOne', 'CrowdStrike', 'Wazuh', 'Linux & Win'],
                desc: 'Operasional harian sebagai L1 Security Engineer untuk ±100 server produksi Windows dan Linux menggunakan tools XDR SentinelOne & CrowdStrike di PT Dikstra Cipta Solusi.',
                overview: 'Di PT Dikstra Cipta Solusi (penempatan onsite klien sektor perbankan sejak Agustus 2025), saya bekerja sebagai L1 Security Engineer yang menangani pemantauan keamanan endpoint secara mandiri untuk ±100 server produksi Windows dan Linux menggunakan tools XDR SentinelOne dan CrowdStrike.\n\nFokus utama pekerjaan adalah menjaga keseimbangan antara respons cepat terhadap aktivitas mencurigakan dan stabilitas layanan produksi perbankan — memastikan setiap pengecekan alert, pemasangan/upgrade agent, penyesuaian policy/exclusion, hingga containment berjalan teliti dan terdokumentasi.',
                architecture: [
                    { step: '01 · Deteksi & Triage L1', detail: 'Memantau console SentinelOne (±50 server) dan CrowdStrike Falcon (±50 server), memeriksa severity alert, pohon proses pemicu, dan fungsi server.' },
                    { step: '02 · Verifikasi Konteks', detail: 'Membedakan skrip admin rutin atau aktivitas aplikasi internal dari perilaku mencurigakan untuk menekan false positive tanpa menurunkan proteksi.' },
                    { step: '03 · Isolasi / Firewall Block', detail: 'Menjalankan containment endpoint atau host firewall blocking (IP/port mencurigakan) begitu ancaman terkonfirmasi, dengan koordinasi agar dampak layanan minimal.' },
                    { step: '04 · Perawatan Agent & Laporan', detail: 'Instalasi & upgrade agent XDR di Windows/Linux, troubleshooting dependensi kernel Linux, serta pelaporan berkala ke tim IT/keamanan klien.' }
                ],
                features: [
                    { title: 'Operasional Dual-Platform XDR (±100 Server)', detail: 'Pemantauan harian secara mandiri di SentinelOne (±50 server produksi) dan CrowdStrike Falcon (±50 server produksi) lintas Windows Server dan Linux.' },
                    { title: 'Instalasi, Upgrade & Troubleshooting Agent', detail: 'Pemasangan sensor pada server baru, upgrade versi terjadwal, pengecekan kesehatan koneksi console, serta penyelesaian error dependensi kernel Linux.' },
                    { title: 'Manajemen Policy, Exclusion & Host Firewall', detail: 'Penyesuaian policy XDR sesuai profil server, penambahan exclusion terverifikasi, serta penerapan aturan firewall blocking langsung pada endpoint.' },
                    { title: 'Laporan Operasional & Koordinasi Klien', detail: 'Menyusun laporan rutin status agent, ringkasan alert, tindakan isolasi, dan daftar tindak lanjut bersama tim IT dan keamanan internal klien.' }
                ],
                specs: [
                    { label: 'Tools XDR Utama', value: 'SentinelOne & CrowdStrike Falcon (+ Wazuh SIEM/XDR)' },
                    { label: 'Cakupan Infrastruktur', value: '±100 Server Produksi Windows & Linux (Sektor Perbankan)' },
                    { label: 'Pelatihan Vendor', value: 'SentinelOne University & CrowdStrike University (2025–2026)' },
                    { label: 'Perusahaan', value: 'PT Dikstra Cipta Solusi (Agustus 2025 – Sekarang)' }
                ],
                tech: 'SentinelOne, CrowdStrike Falcon, Wazuh, Linux Debian/Ubuntu, Windows Server, Host Firewall',
                role: 'L1 Security Engineer',
                liveUrl: '',
                articleSlug: 'sentinelone-xdr-vps-hardening',
                challenges: [
                    'Stabilitas Server Produksi Perbankan: Memastikan setiap perubahan policy, exclusion, upgrade agent, atau isolasi tidak mengganggu layanan inti klien.',
                    'Troubleshooting Kompatibilitas Linux: Menangani kendala dependensi OS/kernel dan konflik aplikasi internal saat instalasi atau pembaruan sensor XDR di Linux.'
                ],
                references: [
                    { label: 'Artikel Praktis Hardening Linux VPS & XDR', url: '/artikel/sentinelone-xdr-vps-hardening', internal: true }
                ]
            },
            {
                id: 'samrifa',
                title: 'PT SAMRIFA STUDIO TEKNOLOGI & NetMon',
                badge: 'Perusahaan Resmi',
                categories: ['backend', 'security'],
                year: 'Feb 2026 – Sekarang',
                icon: 'building-2',
                image: '/assets/projects/samrifa-netmon.webp',
                imageCaption: 'Ekosistem produksi Laravel & Linux PT SAMRIFA STUDIO TEKNOLOGI: NetMon Cloud MikroTik, storefront voucher QRIS, dan layanan web bisnis.',
                stackShort: ['PHP Laravel', 'Linux VPS', 'MikroTik API', 'Nginx SSL'],
                desc: 'Perusahaan resmi PT Perorangan (Februari 2026) yang mengembangkan aplikasi web PHP Laravel di Linux VPS: NetMon (MikroTik/RT-RW Net), Catet Aja POS, SakuBio, dan web bisnis.',
                overview: 'Didirikan pada Februari 2026 sebagai wadah resmi untuk pengembangan proyek web berbasis PHP Laravel dan operasional server Linux VPS.\n\nProduk utamanya adalah NetMon (netmon.samrifa.com) — aplikasi SaaS Laravel untuk operator ISP & RT/RW Net yang terhubung langsung ke MikroTik RouterOS API untuk monitoring router, isolir PPPoE, cetak voucher hotspot, hingga halaman toko voucher QRIS (/t/{slug}) yang bisa dikustomisasi oleh setiap mitra dan terindeks Google.',
                architecture: [
                    { step: '01 · Laravel Multi-Tenant Core', detail: 'Arsitektur PHP Laravel + MySQL + Livewire/Tailwind dengan isolasi data per tenant, RBAC staf, dan enkripsi kredensial router MikroTik.' },
                    { step: '02 · MikroTik API & Billing Engine', detail: 'Sinkronisasi profil hotspot, pembuatan voucher massal, monitoring PPPoE/active users, serta pemutusan/aktivasi layanan otomatis.' },
                    { step: '03 · Storefront QRIS & WhatsApp Delivery', detail: 'Setiap mitra mendapat landing page publik /t/{slug} yang bisa diubah tema & tata letaknya, terhubung ke Tripay/Midtrans/Duitku + kirim voucher otomatis ke WhatsApp.' },
                    { step: '04 · Portal SAMRIFA (SSO OAuth2 + PKCE)', detail: 'Autentikasi terpadu lintas aplikasi ekosistem SAMRIFA (Compro, NetMon, Leads CRM, Products) di atas server Linux VPS Nginx/LiteSpeed HTTPS.' }
                ],
                features: [
                    { title: 'NetMon Cloud (MikroTik & RT/RW Net)', detail: 'Monitoring router cloud, generate & cetak voucher hotspot (Mikhmon-compatible), isolir PPPoE, ledger saldo, backup Google Drive, dan storefront voucher QRIS.' },
                    { title: 'Catet Aja POS & SakuBio', detail: 'Aplikasi web kasir POS & pembukuan UMKM offline-first dengan sinkronisasi cloud (Catet Aja) serta platform toko produk digital link-in-bio 0% komisi (SakuBio).' },
                    { title: 'Website Bisnis & Portal SAMRIFA SSO', detail: 'Portal samrifa.com dwibahasa dengan optimasi SEO/GEO, OAuth 2.0 + PKCE SSO, CRM Leads, dan integrasi WhatsApp AI 9Router.' },
                    { title: 'Infrastruktur Linux VPS & Keamanan Web', detail: 'Konfigurasi Linux VPS, HTTPS/TLS, security headers, rate-limiting, dan isolasi kredensial untuk operasional produksi harian.' }
                ],
                specs: [
                    { label: 'Stack Utama', value: 'PHP Laravel, MySQL, Tailwind CSS, Alpine/Livewire, Linux VPS' },
                    { label: 'Badan Hukum & Tahun', value: 'PT Perorangan · Didirikan Februari 2026' },
                    { label: 'Aplikasi Live', value: 'samrifa.com · netmon.samrifa.com · catetaja.samrifa.com · sakubio.samrifa.com' },
                    { label: 'Integrasi Produksi', value: 'MikroTik RouterOS API, QRIS/VA Gateway, GoWA WhatsApp, OAuth2 PKCE' }
                ],
                tech: 'PHP Laravel, MySQL, Tailwind CSS, MikroTik API, Linux VPS, Nginx SSL, OAuth2 + PKCE',
                role: 'Founder & Laravel Web Developer',
                liveUrl: 'https://samrifa.com',
                liveLabel: 'Kunjungi samrifa.com',
                articleSlug: '',
                challenges: [
                    'Koneksi Router Stabil di Multi-Tenant: Menerapkan caching profil, snapshot metadata, dan fallback historis agar storefront voucher publik tetap cepat walau router sedang offline.',
                    'SEO Storefront Mitra & Zero Duplicate: Membangun sitemap.xml dinamis, SSR paket voucher, dan JSON-LD OfferCatalog + LocalBusiness pada halaman /t/{slug}.'
                ],
                references: [
                    { label: 'Website Resmi PT SAMRIFA STUDIO TEKNOLOGI', url: 'https://samrifa.com' },
                    { label: 'NetMon — MikroTik & Hotspot SaaS', url: 'https://netmon.samrifa.com' },
                    { label: 'Contoh Storefront Voucher WiFi Live (/t/samrifa)', url: 'https://netmon.samrifa.com/t/samrifa' }
                ]
            },
            {
                id: 'rumahhub',
                title: 'RumahHub Portal Homelab PWA',
                badge: 'Open Source',
                categories: ['selfhosted', 'backend'],
                year: '2026',
                icon: 'layout-grid',
                image: '/assets/projects/rumahhub.svg',
                imageCaption: 'RumahHub PWA (~25 MB RAM): portal satu pintu untuk RumahCam, RumahTV, Immich, MikroTik, dan telemetri /proc read-only.',
                stackShort: ['Python 3 Stdlib', 'PWA', '~25 MB RAM', 'Zero DB', 'Tailscale'],
                desc: 'Dashboard launcher homelab PWA super ringan (~25 MB RAM, pure Python 3 stdlib tanpa database) untuk menyatukan RumahCam, RumahTV, Immich, Mikhmon, dan telemetri server.',
                overview: 'RumahHub menyatukan seluruh layanan rumah & homelab dalam satu alamat PWA yang bersih agar anggota keluarga tidak perlu menghafal banyak IP dan nomor port.\n\nDibangun tanpa database dan tanpa eksekusi perintah shell — backend hanya membaca /proc Linux secara read-only serta menjalankan probe TCP ringan (cache 10 detik) untuk menampilkan status online dan latensi ms setiap layanan.',
                architecture: [
                    { step: '01 · Zero-Dependency Python Server', detail: 'HTTP server pure Python 3 stdlib (~25 MB RAM, tanpa database & tanpa shell exec) dengan permukaan serang minimal.' },
                    { step: '02 · Smart Network Path Resolver', detail: 'Otomatis mendeteksi jalur akses (Wi-Fi LAN, Tailscale VPN, atau Domain) sehingga tautan selalu mengarah ke alamat yang tepat.' },
                    { step: '03 · Read-Only /proc Telemetry', detail: 'Membaca CPU, RAM, Disk /, Uptime, dan ping router MikroTik dengan cache 10 detik untuk menjaga beban server tetap rendah.' },
                    { step: '04 · Dual-Mode PWA Interface', detail: 'Mode Keluarga (fokus RumahCam, RumahTV, Immich) dan Mode Semua (seluruh layanan admin, latensi ms, dan shortcut pencarian /).' }
                ],
                features: [
                    { title: 'Hero Akses Keluarga (RumahCam, RumahTV, Immich)', detail: 'Pratinjau snapshot CCTV live otomatis dengan tombol Buka Live (HTTP) & Bicara HTTPS, indikator jumlah channel RumahTV aktif, dan akses galeri foto keluarga.' },
                    { title: 'Mode Tampilan Keluarga vs Semua', detail: 'Menyembunyikan panel teknis & statistik server dari anggota keluarga di Mode Keluarga, sambil tetap menyediakan pencarian cepat (/) dan grouping lengkap di Mode Semua.' },
                    { title: 'Jalur Tautan Cerdas & PWA Responsif', detail: 'Switch Otomatis / Wi-Fi / Tailscale / Domain, tema terang/gelap, dapat di-install ke layar utama Android/iOS, dan responsif di zoom 20%–150%.' },
                    { title: 'Konfigurasi 100% Terpisah (.env & services.json)', detail: 'Tidak ada IP privat atau domain pribadi yang tertanam di kode sumber; seluruh file sensitif otomatis diabaikan Git (.gitignore).' }
                ],
                specs: [
                    { label: 'Runtime & Memori', value: 'Python 3 Standard Library · ~25 MB RAM · Tanpa Database' },
                    { label: 'Port & Deploy', value: 'Docker Compose (:8000) · LAN & Tailscale Private Mesh' },
                    { label: 'Model Keamanan', value: 'Read-only /proc, Zero Shell Exec, Config terisolasi .env/JSON' },
                    { label: 'Pengujian', value: 'Unit Test Suite (python3 test_hub.py)' }
                ],
                quickStart: `git clone https://github.com/salman-mustapa/rumahhub.git\ncd rumahhub\ncp .env.example .env && chmod 600 .env\ncp config/services.example.json config/services.json\ndocker compose up -d --build`,
                tech: 'Python 3 Standard Library, PWA, Docker Compose, Linux /proc Telemetry, Tailscale',
                role: 'Creator & Linux/Systems Developer',
                liveUrl: 'https://github.com/salman-mustapa/rumahhub',
                liveLabel: 'Buka Repo GitHub',
                articleSlug: '',
                challenges: [
                    'Keamanan & Minim Permukaan Serang: Menghindari ketergantungan database dan eksekusi subprocess/shell dengan membaca langsung /proc secara read-only.',
                    'Satu Alamat Lintas Jaringan: Resolver tautan cerdas memetakan alamat LAN vs Tailscale secara otomatis agar keluarga tidak pernah mendapat broken link.'
                ],
                references: [
                    { label: 'Repository GitHub RumahHub (README & test_hub.py)', url: 'https://github.com/salman-mustapa/rumahhub' },
                    { label: 'Ekosistem Terkait: RumahCam', url: '/projek/rumahcam', internal: true },
                    { label: 'Ekosistem Terkait: RumahTV', url: '/projek/rumahtv', internal: true }
                ]
            },
            {
                id: 'rumahtv',
                title: 'RumahTV Hybrid Live TV PWA',
                badge: 'Open Source',
                categories: ['selfhosted', 'security'],
                year: '2026',
                icon: 'tv',
                image: '/assets/projects/rumahtv.svg',
                imageCaption: 'RumahTV PWA: pemutar sticky 16:9 ala Android, 90+ FTA terverifikasi 2-tahap, 12+ YouTube Live HD, dan Smart HLS Proxy HMAC-SHA256 Anti-SSRF.',
                stackShort: ['Python 3.12', 'HMAC Proxy', 'Anti-SSRF', 'PWA', 'M3U STB'],
                desc: 'Portal Live TV & Video self-hosted ala aplikasi Android (PWA) dengan 90+ channel FTA terverifikasi 2-tahap, 12+ YouTube Live HD, Smart HLS Proxy HMAC-SHA256 Anti-SSRF, dan export M3U STB.',
                overview: 'RumahTV adalah aplikasi web Live TV & Video self-hosted ringan berbasis Docker yang memadukan siaran resmi YouTube Live 24 Jam 1080p HD (0% beban CPU server) dengan 90+ channel TV Free-to-Air (FTA) Indonesia yang aktif.\n\nDibuat dengan pengalaman mobile ala aplikasi native Android (video 16:9 sticky di atas layar, navigasi bawah 4 tab, serta kontrol shortcut remote TV) dan tetap bisa dipakai langsung di Android TV Box, STB, TiviMate, Kodi, maupun VLC melalui endpoint /playlist.m3u.',
                architecture: [
                    { step: '01 · Deep 2-Stage Segment Probe', detail: 'Memverifikasi playlist FTA bukan sekadar header .m3u8, melainkan benar-benar mengecek aliran byte segmen video (.ts/.m4s) agar daftar bebas channel mati.' },
                    { step: '02 · HMAC-SHA256 Anti-SSRF Proxy', detail: 'Endpoint /api/proxy menandatangani URL dengan HMAC-SHA256 dan memblokir IP privat, loopback, dan metadata cloud di setiap hop redirect.' },
                    { step: '03 · Hybrid Player (HLS + YouTube)', detail: 'Menjalankan 12+ siaran resmi YouTube Live (live_stream?channel=<ID>, 0% CPU) dan pencarian YouTube tanpa API key berdampingan dengan HLS FTA.' },
                    { step: '04 · Multi-Device Output', detail: 'PWA mobile/desktop (:8095) dengan remote shortcut (↑/↓/M/F) plus export /playlist.m3u (?proxy=1 opsional) untuk STB & VLC.' }
                ],
                features: [
                    { title: 'Tampilan PWA ala Android + Sticky 16:9 Player', detail: 'Video penuh menempel di atas layar HP saat menggulir daftar channel di bawahnya, dengan navigasi bawah 4 tab (Live TV · Cari Video · Favorit · Playlist).' },
                    { title: '12+ YouTube Live 24 Jam 1080p HD & Pencarian Tanpa API Key', detail: 'KOMPASTV, CNN Indonesia, Metro TV, iNews, tvOne, Al Jazeera, CNA, DW, dll., ditambah tab pencarian video/live YouTube langsung dengan tombol + Simpan Channel permanen.' },
                    { title: '90+ FTA Indonesia dengan 2-Stage Segment Check', detail: 'Menyaring link mati sampai level segmen .ts/.m4s agar pengalaman menonton stabil tanpa loading buntu.' },
                    { title: 'Smart HLS Proxy HMAC-SHA256 & Anti-SSRF', detail: 'Mengatasi blokir CORS/Referer browser secara aman sambil mencegah penyalahgunaan proxy untuk memindai jaringan internal/LAN.' },
                    { title: 'Kompatibel STB / Android TV Box (/playlist.m3u)', detail: 'Menyediakan export M3U direct maupun melalui Smart Proxy (?proxy=1) untuk TiviMate, Kodi, dan VLC.' }
                ],
                specs: [
                    { label: 'Runtime & Port', value: 'Python 3.12 Stdlib · Docker Compose (:8095)' },
                    { label: 'Keamanan Proxy', value: 'HMAC-SHA256 Signed URL + Anti-SSRF Guard pada setiap redirect hop' },
                    { label: 'Channel & Output', value: '12+ YouTube Live HD · 90+ FTA Verified · /playlist.m3u STB' },
                    { label: 'Pengujian', value: 'Unit Test Suite (python3 test_rumahtv.py)' }
                ],
                quickStart: `git clone https://github.com/salman-mustapa/rumahtv.git\ncd rumahtv && cp .env.example .env && chmod 600 .env\ndocker compose up -d --build\n# Akses web PWA: http://<LAN_IP>:8095\n# STB / VLC M3U: http://<LAN_IP>:8095/playlist.m3u`,
                tech: 'Python 3.12 Stdlib, HMAC-SHA256 HLS Proxy, Anti-SSRF Guard, PWA, M3U Export, Docker',
                role: 'Creator & Security-Focused Developer',
                liveUrl: 'https://github.com/salman-mustapa/rumahtv',
                liveLabel: 'Buka Repo GitHub',
                articleSlug: 'rumahtv-hmac-antissrf',
                challenges: [
                    'Mencegah Open Proxy & SSRF: Setiap permintaan /api/proxy wajib memiliki signature HMAC-SHA256 valid dan melewati resolver DNS yang menolak CIDR privat, loopback, link-local, dan metadata cloud di setiap redirect.',
                    'Menjaga Daftar FTA Bersih: Deep 2-stage health check memverifikasi segmen media nyata agar channel yang sekadar mengembalikan 200 OK kosong langsung tersaring.'
                ],
                references: [
                    { label: 'Repository GitHub RumahTV (README, REST API & Unit Test)', url: 'https://github.com/salman-mustapa/rumahtv' },
                    { label: 'Sumber Daftar FTA Legal (iptv-org/iptv)', url: 'https://github.com/iptv-org/iptv' },
                    { label: 'Artikel Bedah Anti-SSRF & HMAC Proxy RumahTV', url: '/artikel/rumahtv-hmac-antissrf', internal: true }
                ]
            },
            {
                id: 'netrahome',
                title: 'NETRA Home IoT & ERP Internal (Proyek Kontrak)',
                badge: 'Proyek Kontrak',
                categories: ['backend', 'selfhosted'],
                year: 'Mar – Nov 2026',
                icon: 'cpu',
                image: '/assets/projects/netrahome.svg',
                imageCaption: 'Skema proyek kontrak remote di PT Mesin Kantong Ajaib (Mantiq): API backend Express.js + EMQX MQTT untuk MVP smart home & modul frontend ERP.',
                stackShort: ['Express.js', 'EMQX MQTT', 'ERP Frontend', 'Kontrak Remote'],
                desc: 'Proyek kontrak remote di PT Mesin Kantong Ajaib (Mantiq): membangun API backend Express.js + EMQX MQTT untuk MVP smart home IoT serta modul frontend aplikasi ERP internal.',
                overview: 'Dikerjakan secara kontrak remote (Maret – November 2026) untuk PT Mesin Kantong Ajaib (Mantiq, Bandung). Pekerjaan dibagi menjadi dua tahap utama: membangun layanan API backend untuk MVP smart home IoT NETRA Home dan melanjutkan pengembangan modul frontend aplikasi ERP internal perusahaan.\n\nSeluruh pekerjaan dilakukan mengikuti standar dokumentasi teknis tertulis, peer code review tim, serta aturan kerahasiaan dan keamanan data perusahaan.',
                architecture: [
                    { step: '01 · Device Authentication & ACL', detail: 'Autentikasi perangkat IoT pada EMQX MQTT Broker dengan pemisahan hak akses topik (ACL) per perangkat dan validasi peran pengguna.' },
                    { step: '02 · Express.js Command & Automation API', detail: 'Layanan backend Node.js/Express.js menangani rute perintah perangkat, penerimaan status sensor, dan penyimpanan skenario otomatisasi.' },
                    { step: '03 · ERP Internal Frontend Modules', detail: 'Pengembangan dan pemeliharaan modul antarmuka aplikasi ERP internal bersama tim secara remote dengan peer code review.' }
                ],
                features: [
                    { title: 'Backend API IoT (Node.js / Express.js + EMQX MQTT)', detail: 'Menangani autentikasi perangkat, routing perintah real-time ke broker MQTT, penyimpanan aturan otomatisasi, dan validasi peran.' },
                    { title: 'Modul Frontend Aplikasi ERP Internal', detail: 'Mengembangkan dan merawat halaman operasional ERP internal dengan dokumentasi teknis tertulis dan alur peer review Git.' }
                ],
                specs: [
                    { label: 'Klien & Skema', value: 'PT Mesin Kantong Ajaib (Mantiq) · Kontrak Remote' },
                    { label: 'Periode', value: 'Maret – November 2026' },
                    { label: 'Stack Proyek', value: 'Node.js, Express.js, EMQX MQTT Broker, Web Frontend, Git' }
                ],
                tech: 'Node.js, Express.js, EMQX MQTT Broker, Web Frontend, Git & Peer Code Review',
                role: 'Software Developer — Kontrak Remote',
                liveUrl: '',
                articleSlug: 'emqx-express-iot',
                challenges: [
                    'Komunikasi Perangkat Terisolasi: Mengatur validasi peran dan rute perintah antara Express.js dan EMQX MQTT agar perangkat hanya mengakses topiknya sendiri.',
                    'Kolaborasi Remote Terstruktur: Menjaga konsistensi kode pada modul ERP internal melalui dokumentasi tertulis dan peer code review.'
                ],
                references: [
                    { label: 'Catatan Teknis Integrasi EMQX MQTT & Express.js', url: '/artikel/emqx-express-iot', internal: true }
                ]
            },
            {
                id: 'antropometri',
                title: 'Calculators IMT / Antropometri',
                badge: 'HAKI 2026',
                categories: ['backend', 'haki'],
                year: '2026',
                icon: 'calculator',
                image: '/assets/projects/haki-systems.svg',
                imageCaption: 'Bagian dari 3 karya perangkat lunak resmi terdaftar Hak Cipta (HAKI Kemenkumham RI) dengan masa perlindungan 50 tahun.',
                stackShort: ['Android', 'WHO Z-Score', 'Web Linux VPS', 'HAKI RI'],
                desc: 'Aplikasi Android & halaman web kalkulator antropometri dan status gizi standar WHO. Tercatat resmi di HAKI Kemenkumham RI No. 001297659 (1 Juni 2026).',
                overview: 'Dibangun untuk mendukung perhitungan antropometri dan penilaian status gizi (TB/U, BB/U, BB/TB, IMT) secara cepat dan konsisten mengikuti kurva standar WHO.\n\nDilengkapi halaman informasi dan unduhan publik yang berjalan di atas server Linux VPS (antropometri.samrifa.com) serta memperoleh Surat Pencatatan Ciptaan HAKI Kemenkumham RI No. 001297659.',
                features: [
                    { title: 'Kalkulasi Standar WHO Z-Score & IMT', detail: 'Menghitung indikator status gizi lintas rentang usia secara akurat berdasarkan tabel referensi standar WHO.' },
                    { title: 'Halaman Info & Unduhan Publik di Linux VPS', detail: 'Disediakan situs resmi antropometri.samrifa.com untuk informasi dokumentasi dan akses unduhan aplikasi.' }
                ],
                specs: [
                    { label: 'Nomor HAKI RI', value: 'No. 001297659 (1 Juni 2026 · Perlindungan 50 Tahun)' },
                    { label: 'Platform', value: 'Android & Halaman Web Linux VPS' },
                    { label: 'URL Live', value: 'https://antropometri.samrifa.com' }
                ],
                tech: 'Android, Web App, Linux VPS HTTPS, Algoritma Z-Score WHO',
                role: 'Developer & Pemegang Hak Cipta',
                liveUrl: 'https://antropometri.samrifa.com',
                liveLabel: 'Buka Web Live',
                articleSlug: '',
                challenges: [
                    'Presisi Perhitungan WHO: Menerjemahkan tabel referensi LMS WHO ke dalam kalkulasi Z-Score akurat di berbagai rentang usia.',
                    'Publikasi & Legalitas Karya: Rilis di Google Play Store dan memperoleh pencatatan resmi HAKI Kemenkumham RI.'
                ],
                references: [
                    { label: 'Halaman Resmi & Unduh (antropometri.samrifa.com)', url: 'https://antropometri.samrifa.com' }
                ]
            },
            {
                id: 'lab-ft-ung',
                title: 'Sistem Sarana Lab FT UNG',
                badge: 'HAKI 2023',
                categories: ['backend', 'haki'],
                year: '2023',
                icon: 'qr-code',
                image: '/assets/projects/haki-systems.svg',
                imageCaption: 'Karya skripsi S1 Sistem Informasi UNG berbasis PHP Laravel & Android QR-Code, terdaftar HAKI Kemenkumham RI No. 000480059.',
                stackShort: ['PHP Laravel', 'Android', 'QR-Code', 'MySQL', 'HAKI RI'],
                desc: 'Aplikasi manajemen inventaris, peminjaman, dan perawatan alat laboratorium Fakultas Teknik UNG berbasis Laravel & Android QR-Code. HAKI RI No. 000480059.',
                overview: 'Dikembangkan sebagai karya skripsi S1 Sistem Informasi Universitas Negeri Gorontalo untuk membantu asisten laboratorium, dosen, dan mahasiswa melacak kondisi serta peminjaman perangkat praktikum secara terstruktur melalui pemindaian QR-Code yang terhubung ke backend PHP Laravel & MySQL.',
                features: [
                    { title: 'Inventaris & Peminjaman Berbasis QR-Code', detail: 'Memangkas pencatatan manual sehingga riwayat kondisi, lokasi, dan status peminjaman perangkat praktikum selalu akurat.' },
                    { title: 'Backend PHP Laravel Multi-Peran', detail: 'Memisahkan hak akses Asisten Laboratorium, Dosen, dan Mahasiswa dengan laporan kondisi sarana yang mudah diaudit.' }
                ],
                specs: [
                    { label: 'Nomor HAKI RI', value: 'No. 000480059 (20 Juni 2023 · Perlindungan 50 Tahun)' },
                    { label: 'Stack Utama', value: 'PHP Laravel, MySQL, Android QR-Code' },
                    { label: 'Institusi', value: 'Fakultas Teknik — Universitas Negeri Gorontalo' }
                ],
                tech: 'PHP Laravel, MySQL, Android SDK, QR-Code Scanner',
                role: 'Developer (Skripsi S.Kom.)',
                liveUrl: '',
                articleSlug: '',
                challenges: [
                    'Audit Aset via QR-Code: Memangkas pencatatan manual sehingga riwayat kondisi alat laboratorium selalu tercatat akurat.',
                    'Hak Akses Multi-Peran: Memisahkan kewenangan Asisten Lab, Dosen, dan Mahasiswa dengan rapi.'
                ]
            },
            {
                id: 'silet',
                title: 'SILET Diskominfo Bone Bolango',
                badge: 'HAKI 2021',
                categories: ['backend', 'haki'],
                year: '2021',
                icon: 'wifi',
                image: '/assets/projects/haki-systems.svg',
                imageCaption: 'Sistem web pencatatan pemasangan dan pengawasan titik Wi-Fi publik Diskominfo Bone Bolango, terdaftar HAKI RI No. 000269388.',
                stackShort: ['PHP Laravel', 'MySQL', 'MikroTik', 'HAKI RI'],
                desc: 'Sistem Informasi Layanan Internet Masyarakat (SILET) untuk pencatatan pemasangan Wi-Fi publik dan pelaporan gangguan jaringan lintas OPD Diskominfo Bone Bolango. HAKI RI No. 000269388.',
                overview: 'Dibangun untuk mendukung tim jaringan Dinas Komunikasi dan Informatika Kabupaten Bone Bolango dalam mencatat pemasangan layanan internet masyarakat lintas OPD, memantau titik Wi-Fi publik, serta menindaklanjuti laporan gangguan jaringan secara terstruktur.',
                features: [
                    { title: 'Pencatatan Titik Layanan Internet Publik', detail: 'Mendata lokasi pemasangan, perangkat jaringan, serta status operasional titik Wi-Fi publik lintas OPD.' },
                    { title: 'Alur Pelaporan & Tindak Lanjut Gangguan', detail: 'Membantu teknisi lapangan memantau tiket gangguan dari laporan masuk hingga selesai diperbaiki.' }
                ],
                specs: [
                    { label: 'Nomor HAKI RI', value: 'No. 000269388 (16 Agustus 2021 · Perlindungan 50 Tahun)' },
                    { label: 'Stack Utama', value: 'PHP Laravel, MySQL, MikroTik' },
                    { label: 'Instansi', value: 'Dinas Komunikasi & Informatika Kabupaten Bone Bolango' }
                ],
                tech: 'PHP Laravel, MySQL, MikroTik, Web Dashboard',
                role: 'Laravel Web Developer',
                liveUrl: '',
                articleSlug: '',
                challenges: [
                    'Data Lapangan Terpusat: Menyatukan pencatatan titik layanan internet lintas OPD yang sebelumnya tersebar di dokumen manual.',
                    'Transparansi Pengaduan: Menyusun alur status penanganan gangguan agar mudah dipantau tim teknis.'
                ]
            }
        ],

        articles: [
            {
                slug: 'server-guardian-l1-soc',
                category: 'L1 SOC & EDR',
                date: 'Desember 2026',
                readTime: '7 menit baca',
                repoUrl: 'https://github.com/salman-mustapa/server-guardian-monitor',
                repoName: 'salman-mustapa/server-guardian-monitor',
                projectId: 'server-guardian',
                title: 'Membangun Guardian SOC: Active EDR ~18 MiB RAM, Freeze-Before-Kill DFIR & Backup AES-256',
                excerpt: 'Bedah arsitektur nyata repo server-guardian-monitor: kernel inotify < 50 ms, Anti-Ransomware Canary, pipeline SIGSTOP → /proc → SIGKILL, de-obfuscator multi-lapis, hingga backup terenkripsi ke Telegram.',
                toc: [
                    { id: 'masalah', label: 'Mengapa Membangun Guardian SOC?' },
                    { id: 'deteksi', label: 'Sensor Real-Time inotify & Canary' },
                    { id: 'dfir', label: 'Pipeline Freeze-Before-Kill DFIR' },
                    { id: 'antitamper', label: '4 Lapis Anti-Tamper Self-Defense' },
                    { id: 'backup', label: 'Threat Intel 31k+ IOC & Backup AES-256' }
                ],
                body: `
                    <p>Menjalankan puluhan kontainer Docker produksi di server Linux dengan kapasitas RAM 8 GB menuntut kehati-hatian ekstra. Agen SIEM/EDR komersial yang berat sering kali menyita ratusan megabyte RAM, padahal ancaman seperti webshell dropper di <code>/tmp</code>, serangan brute-force SSH, reverse shell, hingga ransomware tetap mengintai setiap hari.</p>
                    <p>Berangkat dari kebiasaan kerja sebagai <strong>L1 Security Engineer</strong>, saya membangun proyek open-source <strong>Guardian SOC &amp; Server Monitor</strong> murni memakai <strong>Python 3 standard library + SQLite WAL</strong>. Hasilnya: jejak memori hanya sekitar <strong>~18 MiB RAM</strong> tanpa perlu menambah kontainer Docker baru, namun tetap menghadirkan mekanisme deteksi aktif, forensik RAM (DFIR), dan mitigasi otomatis.</p>

                    <div class="article-callout">
                        <strong>Prinsip Desain Utama (Host Anti-Lockout Guard):</strong> Guardian SOC tidak pernah memutus jaringan host, Tailscale, SSH, ataupun mematikan database inti secara membabi buta. Saat ancaman berasal dari kontainer, hanya kontainer bermasalah tersebut yang di-<em>pause</em> secara terukur.
                    </div>

                    <h2 id="masalah">1. Mengapa Membangun Guardian SOC?</h2>
                    <p>Di server produksi kecil hingga menengah, biasanya ada dua celah besar: monitoring hanya bersifat pasif (baru ketahuan setelah server down) atau skrip pembasmi malware langsung menjalankan <code>kill -9</code> sehingga seluruh bukti forensik di memori (binary terhapus, koneksi C2 aktif, dan pohon proses) ikut lenyap.</p>

                    <h2 id="deteksi">2. Sensor Real-Time inotify (&lt; 50 ms) &amp; Anti-Ransomware Canary</h2>
                    <p>Lapisan sensor menggabungkan pengawasan kernel dan pemeriksaan berkala 1 menit:</p>
                    <div class="article-table-wrap">
                        <table class="article-table">
                            <thead>
                                <tr>
                                    <th>Modul Sensor</th>
                                    <th>Target Ancaman</th>
                                    <th>Tindakan Otomatis</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Kernel inotify (&lt; 50 ms)</strong></td>
                                    <td>Webshell, ekstensi ganda (<code>.php.xlsx</code>), dropper di <code>/tmp</code>, <code>/dev/shm</code>, <code>/var/www</code></td>
                                    <td>Karantina instan <code>chmod 000</code> + Storyline Case + Alert Telegram</td>
                                </tr>
                                <tr>
                                    <td><strong>Anti-Ransomware Canary</strong></td>
                                    <td>Modifikasi file umpan tersembunyi <code>.00_aaa_guardian_canary.*</code> atau lonjakan file <code>.locked/.enc</code></td>
                                    <td><code>SIGSTOP → DFIR → SIGKILL</code> + pause kontainer + pulihkan canary</td>
                                </tr>
                                <tr>
                                    <td><strong>Anti-Lateral &amp; Escape</strong></td>
                                    <td>Scan port internal (SSH, DB, Redis, Docker API) &amp; upaya <code>nsenter</code> / <code>docker.sock</code></td>
                                    <td>Freeze, tangkap bukti socket, lalu hentikan proses/kontainer pelaku</td>
                                </tr>
                                <tr>
                                    <td><strong>Multi-Layer De-Obfuscator</strong></td>
                                    <td>Evasion Bash/PHP/Node/Python (<code>$IFS</code>, Base64 terbalik, Hex, Octal, ROT13)</td>
                                    <td>Dekode rekursif, ekstrak IOC ter-defang, tag MITRE &amp; skor risiko 0–100</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 id="dfir">3. Pipeline Freeze-Before-Kill DFIR (SIGSTOP → /proc → SIGKILL)</h2>
                    <p>Alih-alih langsung membunuh proses berbahaya, engine DFIR membekukan proses di RAM memakai <code>SIGSTOP</code> terlebih dahulu. Selama proses membeku, sistem membaca <code>/proc/&lt;pid&gt;</code> untuk menyelamatkan pohon proses, hash SHA-256, file binary (bahkan jika penyerang sudah menghapusnya dari disk / <em>deleted binary</em>), file descriptor, dan koneksi socket aktif — baru setelah itu mengeksekusi <code>SIGKILL</code>.</p>
                    <div class="code-block-wrap">
                        <div class="code-block-header"><span>Alur DFIR Guardian SOC</span><button type="button" class="btn-copy-code text-emerald-400 hover:underline">Salin</button></div>
                        <pre><code>1. Sensor (inotify / Canary / Lateral Watcher) mendeteksi PID anomali
2. Kirim SIGSTOP -> proses membeku di RAM (tidak sempat menghapus jejak)
3. Capture /proc/&lt;pid&gt; (cmdline, exe/deleted binary, cwd, fd, maps, sockets)
4. Multi-Layer De-Obfuscate + cek Threat Intel SQLite (&lt; 2 ms)
5. Kirim SIGKILL (+ pause kontainer sumber jika berasal dari Docker)
6. Simpan Storyline Bundle (JSON + Markdown + sample ZIP ber-password) &amp; kirim alert Telegram</code></pre>
                    </div>

                    <h2 id="antitamper">4. Empat Lapis Anti-Tamper Self-Defense</h2>
                    <p>Penyerang modern hampir selalu mencoba mematikan alat keamanan terlebih dahulu (MITRE T1562.001). Guardian SOC mencegah hal ini lewat pertahanan timbal balik: cron <code>security_watcher.py</code> menghidupkan ulang <code>guardian-soc.service</code> jika mati, sebaliknya daemon memeriksa dan memulihkan <code>.crontab.baseline</code> setiap 30 detik. Perintah perusak seperti <code>pkill</code> atau <code>crontab -r</code> langsung dihentikan, dan skrip inti dijaga oleh Self-FIM SHA-256 serta opsi <code>chattr +i</code>.</p>

                    <h2 id="backup">5. Threat Intel 31.000+ IOC &amp; Backup Offsite AES-256</h2>
                    <p>Untuk pencocokan reputasi IP/domain tanpa ketergantungan API eksternal yang lambat, Guardian SOC menyinkronkan feed publik (Spamhaus, CINS, Emerging Threats, Feodo, URLhaus, PhishingArmy) ke database lokal SQLite sehingga pencarian selesai di bawah 2 ms. Sementara untuk ketahanan data, backup malam dienkripsi AES-256 sebelum dikirim ke Telegram dengan mekanisme antrean retry agar tidak ada backup yang hilang saat koneksi sedang terganggu.</p>
                `
            },
            {
                slug: 'rumahcam-webrtc-vms',
                category: 'Self-Hosted & IoT',
                date: 'Desember 2026',
                readTime: '6 menit baca',
                repoUrl: 'https://github.com/salman-mustapa/rumahcam',
                repoName: 'salman-mustapa/rumahcam',
                projectId: 'rumahcam',
                title: 'Merancang RumahCam: VMS CCTV 64 Kamera WebRTC (< 0,5 Detik), 2-Way Audio & Tailscale',
                excerpt: 'Bagaimana arsitektur go2rtc Hot Keyframe Cache, remux +faststart tanpa re-encode, dan walkie-talkie 2-arah V380 berjalan ringan di server lokal tanpa biaya cloud.',
                toc: [
                    { id: 'latar', label: 'Masalah NVR Cloud & Aplikasi Bawaan' },
                    { id: 'hotcache', label: 'Hot Keyframe Cache & Fallback 3 Lapis' },
                    { id: 'audio', label: 'Bicara 2-Arah V380 & ONVIF' },
                    { id: 'rekaman', label: 'Rekaman 24/7 Crash-Safe & Tailscale' }
                ],
                body: `
                    <p>Banyak kamera CCTV Wi-Fi murah (seperti seri V380 atau IP cam RTSP/ONVIF) memaksa pengguna bergantung pada aplikasi cloud tertutup dengan iklan, delay berdetik-detik, dan biaya langganan penyimpanan. <strong>RumahCam</strong> saya bangun agar 1 hingga 64 kamera bisa dipantau langsung dari browser secara real-time, direkam 24/7 ke disk sendiri, dan diakses aman dari luar rumah.</p>

                    <h2 id="latar">1. Arsitektur 1 Koneksi Kamera dengan go2rtc</h2>
                    <p>Kesalahan umum saat membuat server CCTV sendiri adalah membiarkan FFmpeg recorder dan setiap browser membuka koneksi RTSP terpisah ke kamera — akibatnya kamera langsung hang atau putus-putus. Di RumahCam, hanya <strong>go2rtc</strong> yang menarik 1 stream dari kamera (atau lewat bridge <code>cctv-v380-decoder</code> untuk kamera port 8800), lalu seluruh browser dan recorder FFmpeg mengambil stream dari go2rtc.</p>

                    <h2 id="hotcache">2. Siaran Instan (&lt; 0,5 Detik) &amp; Fallback 3 Lapis</h2>
                    <p>Karena recorder FFmpeg terus terhubung ke go2rtc 24/7, <em>keyframe</em> video selalu hangat di RAM. Begitu halaman dibuka di HP atau laptop, gambar langsung muncul dalam <strong>0,3–0,8 detik</strong> dengan fallback otomatis: <strong>WebRTC (&lt; 0,5 dtk) → MSE WebSocket (&lt; 1 dtk) → Low-Latency HLS</strong>.</p>
                    <div class="code-block-wrap">
                        <div class="code-block-header"><span>Menjalankan Stack RumahCam</span><button type="button" class="btn-copy-code text-emerald-400 hover:underline">Salin</button></div>
                        <pre><code>git clone https://github.com/salman-mustapa/rumahcam.git
cd rumahcam
cp .env.example .env && chmod 600 .env
docker compose build v380-decoder cctv-portal
docker compose up -d</code></pre>
                    </div>

                    <h2 id="audio">3. Suara 2-Arah (Two-Way Audio) V380 &amp; ONVIF</h2>
                    <p>Untuk kamera RTSP/ONVIF standar, audio 2-arah berjalan via WebRTC backchannel. Sementara untuk kamera Wi-Fi V380 (firmware v3/v31/v32), saya membangun jalur walkie-talkie dengan filter bandpass <code>180–3400 Hz</code>, encoding IMA-ADPCM sinkron, dan enkripsi AES-128-ECB sehingga suara yang keluar di speaker kamera tetap jernih tanpa memutus video live.</p>

                    <h2 id="rekaman">4. Rekaman Crash-Safe (+faststart) &amp; Akses Aman via Tailscale</h2>
                    <p>Rekaman disimpan dalam potongan 15 menit menggunakan <code>-c:v copy</code> (tanpa re-encode sehingga hemat CPU di server RAM 4–8 GB). Begitu segmen selesai, file langsung di-remux dengan <code>+faststart</code> (&lt; 1 detik) agar <em>scrubbing</em> durasi berjalan instan bahkan lewat koneksi seluler via Tailscale — tanpa pernah membuka port CCTV ke internet publik.</p>
                `
            },
            {
                slug: 'rumahtv-hmac-antissrf',
                category: 'Security & Backend',
                date: 'Desember 2026',
                readTime: '5 menit baca',
                repoUrl: 'https://github.com/salman-mustapa/rumahtv',
                repoName: 'salman-mustapa/rumahtv',
                projectId: 'rumahtv',
                title: 'Mengamankan Smart HLS Proxy di RumahTV dengan HMAC-SHA256 & Proteksi Anti-SSRF',
                excerpt: 'Catatan keamanan di balik portal Live TV self-hosted RumahTV: mengapa open media proxy sangat berbahaya bagi jaringan lokal dan cara menutup celah SSRF di setiap hop redirect.',
                toc: [
                    { id: 'risiko', label: 'Bahaya SSRF pada Proxy Streaming' },
                    { id: 'hmac', label: 'Tanda Tangan HMAC-SHA256' },
                    { id: 'probe', label: 'Deep 2-Stage Segment Health Check' }
                ],
                body: `
                    <p>Saat membangun portal streaming seperti <strong>RumahTV</strong> (90+ kanal TV Free-to-Air + YouTube Live HD), banyak stream HLS yang tidak bisa diputar langsung oleh browser karena blokir header <code>CORS</code> atau pengecekan <code>Referer</code>. Solusinya memang memakai server-side proxy — tetapi proxy yang dibuat asal-asalan adalah pintu masuk klasik untuk serangan <strong>SSRF (Server-Side Request Forgery)</strong>.</p>

                    <h2 id="risiko">1. Mengapa Proxy Media Rentan SSRF?</h2>
                    <p>Jika endpoint <code>/api/proxy?url=...</code> langsung mengambil URL sembarang dari pengguna, penyerang bisa memasukkan alamat internal seperti <code>http://127.0.0.1:8099</code>, router lokal <code>192.168.1.1</code>, atau metadata cloud <code>169.254.169.254</code> — bahkan mengecoh filter sederhana lewat HTTP <code>302 Redirect</code> dari domain publik ke IP privat.</p>

                    <h2 id="hmac">2. Pertahanan Ganda: HMAC-SHA256 + Validasi IP di Setiap Hop</h2>
                    <ul>
                        <li><strong>HMAC-SHA256 Signed URL:</strong> Server hanya melayani permintaan ke <code>/api/proxy?t=...&amp;sig=...</code> yang memiliki tanda tangan kriptografis sah dari secret runtime server.</li>
                        <li><strong>DNS &amp; IP Hop Validation:</strong> Sebelum membuka koneksi dan pada setiap redirect hop, alamat IP hasil resolusi DNS diperiksa — seluruh rentang loopback, private RFC1918, link-local, dan multicast otomatis ditolak.</li>
                    </ul>
                    <div class="code-block-wrap">
                        <div class="code-block-header"><span>Contoh Prinsip Validasi IP Anti-SSRF (Python)</span><button type="button" class="btn-copy-code text-emerald-400 hover:underline">Salin</button></div>
                        <pre><code>import ipaddress, socket

def is_safe_public_host(hostname: str) -> bool:
    for _, _, _, _, sockaddr in socket.getaddrinfo(hostname, None):
        ip = ipaddress.ip_address(sockaddr[0])
        if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved or ip.is_multicast:
            return False
    return True</code></pre>
                    </div>

                    <h2 id="probe">3. Deep 2-Stage Segment Health Check</h2>
                    <p>Banyak daftar M3U publik berisi saluran yang mengembalikan <code>HTTP 200</code> pada file <code>.m3u8</code>, padahal segmen videonya sudah mati. RumahTV melakukan pengecekan dua tahap: mem-parsing playlist lalu memverifikasi bahwa segmen media <code>.ts/.m4s</code> benar-benar mengalirkan byte video aktif sebelum menampilkannya ke pengguna dan ke export <code>/playlist.m3u</code> untuk STB/VLC.</p>
                `
            },
            {
                slug: 'emqx-express-iot',
                category: 'IoT Telemetry',
                date: 'Maret 2026',
                readTime: '6 menit baca',
                repoUrl: 'https://github.com/salman-mustapa',
                repoName: 'salman-mustapa (NetraHome)',
                projectId: 'netrahome',
                title: 'Ingesti Data Sensor Real-Time dengan EMQX MQTT Broker dan Express.js',
                excerpt: 'Pengalaman membangun backend NetraHome: konfigurasi EMQX MQTT Broker berenkripsi TLS/ACL, worker Express.js, penyimpanan PostgreSQL, dan distribusi WebSocket latensi rendah.',
                toc: [
                    { id: 'mqtt', label: 'Kenapa MQTT Mengalahkan HTTP Polling?' },
                    { id: 'tls', label: 'Keamanan TLS 8883 & Aturan ACL' },
                    { id: 'worker', label: 'Worker Ingesti Express.js & PostgreSQL' }
                ],
                body: `
                    <p>Ketika puluhan hingga ratusan perangkat sensor smart home mengirim pembaruan status setiap detik, mekanisme HTTP REST polling cepat membebani server. Memisahkan lapisan penerimaan pesan memakai <strong>EMQX MQTT Broker</strong> membuat arsitektur jauh lebih hemat bandwidth sekaligus responsif.</p>

                    <h2 id="mqtt">1. Kenapa MQTT Mengalahkan HTTP Polling?</h2>
                    <p>Overhead header paket MQTT sangat kecil (mulai 2 byte) dan mempertahankan satu koneksi TCP persisten. Saat sensor mendeteksi perubahan suhu, arus listrik, atau status sakelar, data langsung dipublikasikan ke topik tanpa overhead handshake berulang.</p>

                    <h2 id="tls">2. Keamanan MQTTS (TLS 8883) &amp; Isolasi ACL Per Perangkat</h2>
                    <p>Di lingkungan produksi, port plain-text <code>1883</code> tidak pernah dibuka ke publik. Seluruh node terhubung melalui <strong>MQTTS (port 8883 / TLS)</strong> dengan kredensial unik dan aturan Access Control List (ACL) sehingga perangkat <code>dev-01</code> hanya bisa mempublikasikan ke <code>devices/dev-01/telemetry</code> dan tidak bisa mengintip topik rumah pengguna lain.</p>
                    <div class="code-block-wrap">
                        <div class="code-block-header"><span>Subscriber Worker Express.js (TLS)</span><button type="button" class="btn-copy-code text-emerald-400 hover:underline">Salin</button></div>
                        <pre><code>const mqtt = require('mqtt');

const client = mqtt.connect('mqtts://broker.example.com:8883', {
  username: process.env.MQTT_USER,
  password: process.env.MQTT_PASSWORD,
  rejectUnauthorized: true,
  reconnectPeriod: 3000
});

client.on('connect', () => {
  client.subscribe('devices/+/telemetry', { qos: 1 });
});</code></pre>
                    </div>

                    <h2 id="worker">3. Worker Ingesti Express.js &amp; Integrasi Vue.js / Flutter</h2>
                    <p>Backend Express.js memvalidasi skema payload JSON sebelum menulis ke PostgreSQL agar data rusak tidak merusak tabel time-series, lalu mendorong event terbaru via WebSocket ke dashboard Vue.js dan aplikasi Flutter dengan latensi end-to-end di bawah 50 ms.</p>
                `
            },
            {
                slug: 'sentinelone-xdr-vps-hardening',
                category: 'L1 SOC & Security',
                date: 'Agustus 2025',
                readTime: '6 menit baca',
                repoUrl: 'https://github.com/salman-mustapa/server-guardian-monitor',
                repoName: 'SentinelOne XDR & Hardening Notes',
                projectId: 'sentinelone',
                title: 'Hardening Linux VPS & Proteksi Endpoint SentinelOne XDR dari Perspektif L1 Security',
                excerpt: 'Checklist praktis menutup permukaan serang Linux VPS (SSH Ed25519, UFW default-deny, least privilege) dan memaksimalkan visibilitas process tree SentinelOne XDR.',
                toc: [
                    { id: 'os', label: 'Fondasi Hardening OS Linux' },
                    { id: 'xdr', label: 'Peran SentinelOne XDR di Triage L1' },
                    { id: 'privilege', label: 'Least Privilege & Proteksi Rahasia' }
                ],
                body: `
                    <p>Firewall jaringan saja tidak cukup melindungi server aplikasi modern. Jika ada celah di level aplikasi web atau library pihak ketiga, penyerang dapat mengeksekusi perintah langsung dari dalam server. Kombinasi <strong>OS Hardening</strong> yang ketat dan <strong>Endpoint Detection and Response (SentinelOne XDR)</strong> memberikan pertahanan berlapis yang nyata.</p>

                    <h2 id="os">1. Fondasi Hardening OS Linux</h2>
                    <ul>
                        <li>Nonaktifkan login <code>root</code> dan autentikasi password di <code>/etc/ssh/sshd_config</code>; wajibkan SSH Key Ed25519.</li>
                        <li>Setel kebijakan <em>default deny incoming</em> pada UFW dan buka hanya port yang benar-benar dibutuhkan publik (umumnya 443/80).</li>
                        <li>Aktifkan <code>unattended-upgrades</code> agar patch keamanan kernel dan OpenSSL segera terpasang.</li>
                    </ul>
                    <div class="code-block-wrap">
                        <div class="code-block-header"><span>Baseline Firewall UFW Ubuntu Server</span><button type="button" class="btn-copy-code text-emerald-400 hover:underline">Salin</button></div>
                        <pre><code>sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 443/tcp
sudo ufw enable && sudo ufw status verbose</code></pre>
                    </div>

                    <h2 id="xdr">2. Visibilitas Process Tree SentinelOne XDR untuk Triage L1</h2>
                    <p>Saat alert muncul di konsol SOC, waktu adalah segalanya. SentinelOne XDR merekam rantai proses lengkap — misalnya <code>php-fpm → sh → curl → /tmp/.x</code> — sehingga analis L1 bisa langsung membedakan apakah aktivitas itu sah atau eksploitasi RCE, lalu melakukan isolasi jaringan endpoint dalam hitungan detik.</p>

                    <h2 id="privilege">3. Prinsip Least Privilege &amp; Kunci File Rahasia</h2>
                    <p>Jangan pernah menjalankan service Node.js, Python, atau PHP sebagai <code>root</code> bila tidak perlu. Pastikan berkas kredensial (<code>.env</code>, private key) dikunci dengan <code>chmod 600</code> dan tidak pernah masuk ke repositori Git maupun layer image Docker.</p>
                `
            }
        ]
    };

    // Legacy compatibility alias
    window.additionalProjectsData = window.PORTFOLIO_DATA.projects;
})();
