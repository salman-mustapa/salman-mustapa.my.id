(function () {
    'use strict';

    window.PORTFOLIO_DATA = {
        skillGroups: [
            {
                title: 'Keamanan Endpoint & XDR',
                icon: 'shield-alert',
                items: [
                    'SentinelOne (L1 Monitoring, Policy, Containment)',
                    'CrowdStrike Falcon (L1 Monitoring & Isolasi)',
                    'Wazuh (SIEM / XDR Open-Source)',
                    'Host Firewall Blocking & Triage Insiden L1',
                    'Instalasi, Upgrade & Troubleshooting Agent Server'
                ]
            },
            {
                title: 'Server & Administrasi Linux',
                icon: 'server',
                items: [
                    'Linux Debian & Ubuntu (CLI / Shell)',
                    'Pengelolaan Linux VPS & Server Lokal',
                    'Windows Server (Setup Agent XDR)',
                    'Nginx & Apache Reverse Proxy + SSL/TLS',
                    'Docker Self-Hosted & Backup Server'
                ]
            },
            {
                title: 'Pengembangan Web & Laravel',
                icon: 'code-2',
                items: [
                    'PHP & Laravel Framework (Utama)',
                    'MySQL & Perancangan Database Relasional',
                    'Web Frontend (Blade, Livewire, Tailwind)',
                    'Node.js / Express.js & EMQX MQTT (Proyek)',
                    'Git, Code Review & Dokumentasi Teknis'
                ]
            },
            {
                title: 'Jaringan & Operasional IT',
                icon: 'network',
                items: [
                    'MikroTik (Routing, PPPoE, Hotspot/RT-RW Net)',
                    'Integrasi MikroTik API & Billing (NetMon)',
                    'TCP/IP, DNS/DHCP & Dasar Jaringan Cisco',
                    'Tailscale Private Mesh VPN',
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
                title: 'Security Engineer (L1 XDR Support)',
                company: 'PT Dikstra Cipta Solusi — Onsite Klien Sektor Perbankan',
                desc: 'Menangani operasional harian L1 XDR secara mandiri untuk ±100 server produksi Windows dan Linux (±50 di SentinelOne dan ±50 di CrowdStrike Falcon): monitoring alert, triage awal, isolasi/containment, instalasi & upgrade agent, policy, firewall blocking, serta pelaporan rutin.'
            },
            {
                year: 'Feb 2026 – Sekarang',
                title: 'Founder & Web Developer',
                company: 'PT SAMRIFA STUDIO TEKNOLOGI (Perusahaan Resmi — samrifa.com)',
                desc: 'Mendirikan dan menjalankan perusahaan perangkat lunak berbadan hukum PT Perorangan sejak Februari 2026. Membangun aplikasi web berbasis PHP Laravel (NetMon, Catet Aja POS, Lapak, SakuBio), layanan web bisnis custom, serta pengelolaan server Linux VPS.'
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
                stackShort: ['Python 3 Stdlib', 'SQLite WAL', 'inotify', 'AES-256'],
                desc: 'Active EDR, DFIR Storyline Console, Anti-Ransomware Canary, dan Server Guardian untuk Linux & Docker (~18 MiB RAM, 0 dependensi eksternal) dengan backup offsite AES-256 ke Telegram.',
                overview: 'Guardian SOC & Server Monitor dirancang khusus untuk server produksi Linux berkapasitas terbatas (~18 MiB RAM, tanpa kontainer tambahan) namun membutuhkan visibilitas setara enterprise. Menggabungkan sensor kernel inotify (< 50 ms), jebakan Anti-Ransomware Canary, pipeline Freeze-Before-Kill DFIR (SIGSTOP → /proc RAM Capture → SIGKILL), Multi-Layer Payload De-Obfuscator, 31.000+ IOC Threat Intel lokal, 4 lapis Anti-Tamper Self-Defense, Web Console (:8099), serta backup malam terenkripsi AES-256 ke Telegram.',
                tech: 'Python 3 Standard Library, SQLite WAL, Kernel inotify & auditd, Docker API, Fail2Ban, AES-256, Telegram Bot',
                role: 'Creator & L1 Security Engineer',
                liveUrl: 'https://github.com/salman-mustapa/server-guardian-monitor',
                liveLabel: 'Buka Repo GitHub',
                articleSlug: 'server-guardian-l1-soc',
                challenges: [
                    'Freeze-Before-Kill DFIR (SIGSTOP → /proc → SIGKILL): Membekukan proses mencurigakan di RAM terlebih dulu agar bukti tree proses, binary terhapus, file descriptor, dan socket terekam utuh sebelum dimatikan.',
                    'Anti-Tamper Self-Defense 4 Lapis: Daemon dan cron saling menjaga, membunuh perintah pkill/crontab -r, serta melindungi skrip inti dengan Self-FIM SHA-256 dan chattr +i.',
                    'Host Anti-Lockout Guard: Hanya menghentikan kontainer yang bermasalah tanpa pernah memutus SSH, Tailscale, atau database produksi inti.'
                ]
            },
            {
                id: 'rumahcam',
                title: 'RumahCam CCTV VMS 24/7',
                badge: 'Open Source',
                categories: ['selfhosted', 'security'],
                year: '2026',
                icon: 'video',
                stackShort: ['go2rtc', 'WebRTC/MSE', 'V380 2-Way', 'Tailscale'],
                desc: 'VMS CCTV self-hosted untuk 1–64 kamera dengan live < 0,5 detik, rekaman MP4 24/7 (+faststart), bicara 2-arah V380 & ONVIF, auto-discovery LAN, dan akses Tailscale tanpa buka port publik.',
                overview: 'RumahCam menggantikan NVR berbayar dan layanan cloud dengan arsitektur Docker ringan di server lokal. Memakai go2rtc Hot Keyframe Cache sehingga siaran langsung di browser langsung tampil dalam < 0,3–0,8 detik, fallback 3 lapis (WebRTC → MSE → Low-Latency HLS), rekaman -c:v copy tanpa re-encode yang ramah RAM 4–8 GB, fitur walkie-talkie 2-arah untuk kamera V380 maupun ONVIF, serta zoom digital 6× dan panel FAB fullscreen.',
                tech: 'Docker, go2rtc, FFmpeg (-c:v copy +faststart), WebRTC/MSE, V380 Protocol, ONVIF, Tailscale',
                role: 'Creator & Systems Engineer',
                liveUrl: 'https://github.com/salman-mustapa/rumahcam',
                liveLabel: 'Buka Repo GitHub',
                articleSlug: 'rumahcam-webrtc-vms',
                challenges: [
                    'Hot Keyframe Cache & 1 Koneksi Kamera: Recorder FFmpeg ikut menarik stream dari go2rtc sehingga kamera tidak terbebani dan browser langsung tampil dalam sub-detik.',
                    'Audio 2-Arah Jernih V380: Menerapkan bandpass filter 180–3400 Hz, IMA-ADPCM sinkron, dan enkripsi AES-128-ECB agar suara keluar bersih tanpa memutus video live.',
                    'Keamanan Tanpa Port Forwarding: Seluruh akses jarak jauh berjalan lewat mesh privat Tailscale dan dilengkapi PIN Admin untuk pengaturan.'
                ]
            },
            {
                id: 'rumahhub',
                title: 'RumahHub Portal Homelab PWA',
                badge: 'Open Source',
                categories: ['selfhosted', 'backend'],
                year: '2026',
                icon: 'layout-grid',
                stackShort: ['Python 3 Stdlib', 'PWA', '~25MB RAM', 'Tailscale'],
                desc: 'Portal satu pintu homelab berbasis PWA (~25 MB RAM, pure Python 3 stdlib tanpa database) dengan mode Keluarga vs Semua, tautan otomatis LAN/Tailscale, dan telemetri /proc read-only.',
                overview: 'RumahHub menyatukan RumahCam, RumahTV, Immich, Mikhmon, Outline, dan Portainer dalam satu halaman PWA bersih sehingga anggota keluarga cukup membuka satu alamat tanpa menghafal port. Dilengkapi deteksi jalur jaringan cerdas (Wi-Fi LAN, Tailscale, atau Domain) serta pemantauan RAM, Disk, CPU, dan ping router secara read-only.',
                tech: 'Python 3 Standard Library, PWA, Docker Multi-Arch, Linux /proc Telemetry',
                role: 'Creator & Backend Engineer',
                liveUrl: 'https://github.com/salman-mustapa/rumahhub',
                liveLabel: 'Buka Repo GitHub',
                articleSlug: '',
                challenges: [
                    'Zero-Dependency & Permukaan Serang Minimal: Tanpa database dan tanpa eksekusi shell — hanya membaca /proc secara read-only dengan cache 10 detik.',
                    'Konfigurasi Terpisah 100%: Seluruh IP privat dan daftar layanan terisolasi di .env & config/services.json (diabaikan Git).'
                ]
            },
            {
                id: 'rumahtv',
                title: 'RumahTV Hybrid Live TV PWA',
                badge: 'Open Source',
                categories: ['selfhosted', 'security'],
                year: '2026',
                icon: 'tv',
                stackShort: ['Python 3.12', 'HMAC Proxy', 'Anti-SSRF', 'M3U STB'],
                desc: 'Portal Live TV & Video PWA dengan 90+ kanal FTA terverifikasi 2-tahap, 12+ YouTube Live HD, Smart HLS Proxy bertanda tangan HMAC-SHA256 anti-SSRF, dan export /playlist.m3u untuk STB.',
                overview: 'RumahTV menggabungkan siaran YouTube Live 24 Jam HD (0% beban CPU server) dengan 90+ saluran TV Free-to-Air Indonesia yang dicek langsung sampai level segmen video (.ts/.m4s). Smart HLS Proxy-nya dilindungi tanda tangan kriptografis HMAC-SHA256 serta filter Anti-SSRF yang memblokir IP privat, loopback, dan metadata cloud di setiap hop redirect.',
                tech: 'Python 3.12 Stdlib, HMAC-SHA256 HLS Proxy, Anti-SSRF Guard, PWA, M3U Export, Docker',
                role: 'Creator & Security-Focused Backend Dev',
                liveUrl: 'https://github.com/salman-mustapa/rumahtv',
                liveLabel: 'Buka Repo GitHub',
                articleSlug: 'rumahtv-hmac-antissrf',
                challenges: [
                    'Smart Proxy Anti-SSRF Bertanda Tangan HMAC: Mencegah penyalahgunaan proxy untuk memindai jaringan internal sekaligus mengatasi pembatasan CORS/Referer.',
                    'Deep 2-Stage Health Check: Memastikan daftar saluran selalu bersih dari link mati dengan menguji segmen media secara nyata.'
                ]
            },
            {
                id: 'netrahome',
                title: 'NETRA Home IoT & ERP Internal (Proyek Kontrak)',
                badge: 'Proyek Kontrak',
                categories: ['backend', 'selfhosted'],
                year: 'Mar – Nov 2026',
                icon: 'cpu',
                stackShort: ['Express.js', 'EMQX MQTT', 'ERP Frontend', 'Remote'],
                desc: 'Proyek kontrak remote di PT Mesin Kantong Ajaib (Mantiq): membangun API backend Express.js + EMQX MQTT untuk MVP smart home IoT serta modul frontend aplikasi ERP internal.',
                overview: 'Dikerjakan secara kontrak remote (Maret–November 2026) untuk PT Mesin Kantong Ajaib (Mantiq). Pada tahap MVP smart home NETRA Home, saya membangun layanan API backend Node.js/Express.js dengan integrasi EMQX MQTT (autentikasi perangkat, rute perintah, penyimpanan otomatisasi, dan validasi peran), kemudian melanjutkan pengembangan modul frontend ERP internal dengan dokumentasi teknis tertulis dan peer code review.',
                tech: 'Node.js, Express.js, EMQX MQTT Broker, Web Frontend, Git & Peer Code Review',
                role: 'Software Developer — Kontrak Remote',
                liveUrl: '',
                articleSlug: 'emqx-express-iot',
                challenges: [
                    'Komunikasi Perangkat Real-Time: Menangani autentikasi perangkat, rute perintah, dan validasi peran antara API Express.js dan EMQX MQTT.',
                    'Kualitas Kode & Kolaborasi: Mengembangkan modul frontend ERP internal mengikuti dokumentasi teknis tertulis dan standar peer review tim.'
                ]
            },
            {
                id: 'sentinelone',
                title: 'Operasional L1 XDR: SentinelOne & CrowdStrike',
                badge: 'Security Ops',
                categories: ['security'],
                year: 'Agu 2025 – Sekarang',
                icon: 'shield-alert',
                stackShort: ['SentinelOne', 'CrowdStrike', 'L1 XDR', 'Linux & Win'],
                desc: 'Operasional harian L1 XDR pada ±100 server produksi Windows dan Linux di lingkungan klien perbankan (PT Dikstra Cipta Solusi): monitoring alert, triage, containment, agent & policy.',
                overview: 'Menangani operasional harian L1 XDR secara mandiri untuk ±50 server di SentinelOne dan ±50 server di CrowdStrike Falcon. Fokus pekerjaan meliputi pemantauan alert harian, triage proses pemicu untuk membedakan skrip admin dari ancaman nyata, isolasi/containment yang hati-hati, instalasi & upgrade agent, penyesuaian policy/exclusion, host firewall blocking, serta pelaporan rutin ke tim IT/keamanan klien.',
                tech: 'SentinelOne XDR, CrowdStrike Falcon, Wazuh, Linux Debian/Ubuntu, Windows Server, Host Firewall',
                role: 'Security Engineer (L1 XDR Support)',
                liveUrl: '',
                articleSlug: 'sentinelone-xdr-vps-hardening',
                challenges: [
                    'Operasional Dual-Platform Tanpa Gangguan Layanan: Menjaga kestabilan server produksi perbankan saat menangani policy, exclusion, maupun containment endpoint.',
                    'Troubleshooting Agent Lintas OS: Menangani kendala instalasi, upgrade versi, dependensi kernel Linux, dan kompatibilitas aplikasi internal server.'
                ]
            },
            {
                id: 'samrifa',
                title: 'PT SAMRIFA STUDIO TEKNOLOGI & NetMon',
                badge: 'Perusahaan Resmi',
                categories: ['backend', 'security'],
                year: 'Feb 2026 – Sekarang',
                icon: 'building-2',
                stackShort: ['PHP Laravel', 'MikroTik API', 'Linux VPS', 'Nginx SSL'],
                desc: 'Perusahaan resmi PT Perorangan (didirikan Feb 2026) yang membangun aplikasi web Laravel siap pakai seperti NetMon (MikroTik/RT-RW Net), Catet Aja POS, SakuBio, dan layanan web bisnis.',
                overview: 'Didirikan pada Februari 2026 sebagai wadah resmi untuk pengembangan aplikasi web berbasis PHP Laravel dan pengelolaan server Linux VPS. Mencakup NetMon (manajemen MikroTik API, PPPoE, voucher hotspot QRIS), Catet Aja (kasir POS offline-first UMKM), SakuBio, serta portal samrifa.com yang terintegrasi CRM Leads dan otomasi WhatsApp.',
                tech: 'PHP Laravel, Tailwind CSS, MySQL, MikroTik API, Linux VPS, Nginx SSL',
                role: 'Founder & Web Developer',
                liveUrl: 'https://samrifa.com',
                liveLabel: 'Kunjungi samrifa.com',
                articleSlug: '',
                challenges: [
                    'Aplikasi Web Produksi Berbasis Laravel: Membangun dan merawat NetMon, Catet Aja, SakuBio, dan samrifa.com di atas infrastruktur Linux VPS.',
                    'Integrasi Operasional Nyata: Menghubungkan MikroTik RouterOS API, pembayaran QRIS, analitik, dan WhatsApp Gateway secara aman.'
                ]
            },
            {
                id: 'antropometri',
                title: 'Calculators IMT / Antropometri',
                badge: 'HAKI 2026',
                categories: ['backend', 'haki'],
                year: '2026',
                icon: 'calculator',
                stackShort: ['Android', 'WHO Z-Score', 'Web Live', 'HAKI RI'],
                desc: 'Aplikasi Android & Web kalkulator antropometri dan status gizi berbasis standar WHO untuk penelitian dosen. Rilis di Play Store dan tercatat resmi di HAKI RI No. 001297659.',
                overview: 'Dibangun untuk membantu pengukuran status gizi (TB/U, BB/U, BB/TB, IMT) secara akurat mengikuti kurva standar WHO. Aplikasi tersedia di Google Play Store dan versi web publik di antropometri.samrifa.com.',
                tech: 'Android SDK, Web App, REST API, Algoritma Z-Score WHO',
                role: 'Full-Stack & Android Developer',
                liveUrl: 'https://antropometri.samrifa.com',
                liveLabel: 'Buka Web Live',
                articleSlug: '',
                challenges: [
                    'Presisi Perhitungan WHO: Menerjemahkan tabel referensi LMS WHO ke dalam kalkulasi Z-Score akurat di berbagai rentang usia.',
                    'Publikasi & Legalitas Karya: Rilis di Google Play Store dan memperoleh Surat Pencatatan Ciptaan HAKI Kemenkumham RI No. 001297659.'
                ]
            },
            {
                id: 'lab-ft-ung',
                title: 'Sistem Sarana Lab FT UNG',
                badge: 'HAKI 2023',
                categories: ['backend', 'haki'],
                year: '2023',
                icon: 'qr-code',
                stackShort: ['Android', 'Laravel', 'QR-Code', 'HAKI RI'],
                desc: 'Aplikasi manajemen inventaris, peminjaman, dan perawatan alat laboratorium Fakultas Teknik UNG berbasis Android QR-Code & Web. Tercatat di HAKI RI No. 000480059.',
                overview: 'Mempermudah asisten laboratorium, dosen, dan mahasiswa dalam melacak ketersediaan serta kondisi perangkat praktikum menggunakan pemindaian QR-Code yang terhubung ke backend Laravel.',
                tech: 'Android SDK, PHP Laravel, MySQL, QR-Code Scanner',
                role: 'Full-Stack Developer (Skripsi S.Kom.)',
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
                stackShort: ['Laravel', 'MikroTik API', 'MySQL', 'HAKI RI'],
                desc: 'Sistem Informasi Layanan Internet Masyarakat (SILET) untuk pengawasan titik Wi-Fi publik dan pelaporan gangguan jaringan Diskominfo Bone Bolango. HAKI RI No. 000269388.',
                overview: 'Dikembangkan untuk membantu tim teknis Diskominfo Kabupaten Bone Bolango memantau status layanan internet publik dan menindaklanjuti pengaduan masyarakat secara terstruktur.',
                tech: 'PHP Laravel, MySQL, MikroTik API, Web Dashboard',
                role: 'Backend & Web Developer',
                liveUrl: '',
                articleSlug: '',
                challenges: [
                    'Integrasi Router MikroTik: Mengambil status titik layanan jaringan secara langsung agar tim lapangan cepat mengetahui lokasi gangguan.',
                    'Transparansi Pengaduan: Menyusun alur laporan warga dari masuk hingga selesai ditangani.'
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
