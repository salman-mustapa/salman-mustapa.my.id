(function () {
    'use strict';

    const PORTFOLIO_API_ENDPOINT = 'https://samrifa.com/api/public/portfolio-inquiry';
    const OFFICIAL_WA_NUMBER = '6285299116574';
    const GITHUB_USERNAME = 'salman-mustapa';

    // =========================================================================
    // Structured Portfolio Data (shared cleanly with detail.html)
    // =========================================================================
    const skillGroups = [
        {
            title: 'Keamanan & SOC L1',
            icon: 'shield-alert',
            items: ['L1 SOC Monitoring & Alert Triage', 'SentinelOne XDR', 'Linux VPS Hardening', 'Fail2Ban & UFW Firewall', 'Active Defense & Incident Isolation']
        },
        {
            title: 'Backend & Database',
            icon: 'server',
            items: ['Express.js (Node.js)', 'PHP Laravel Framework', 'Python (Stdlib & Automation)', 'PostgreSQL & MySQL Indexing', 'REST API & WebSockets']
        },
        {
            title: 'IoT & Infrastruktur Self-Hosted',
            icon: 'cpu',
            items: ['EMQX MQTT Broker (TLS/ACL)', 'Docker & Multi-Arch CI/CD', 'Nginx Reverse Proxy & SSL', 'Tailscale VPN', 'MikroTik & Cisco Networking']
        },
        {
            title: 'Integrasi & Kolaborasi',
            icon: 'git-branch',
            items: ['API untuk Vue.js & Flutter', 'WhatsApp Gateway Integration', 'Git & Feature-Branch Workflow', 'Dokumentasi & Technical Writing']
        }
    ];

    const certifications = [
        { year: '2025', items: ['Prinsip Pemrograman SOLID — Dicoding', 'Memulai Pemrograman Java — Dicoding'] },
        { year: '2024', items: ['Operator Komputer Madya — BNSP', 'Microsoft Office 365 — Pijar Mahir'] },
        { year: '2023', items: ['Junior Network Administrator — BNSP', 'Fundamental MikroTik, Cisco & Linux — ID-Networkers'] }
    ];

    const education = [
        {
            year: '2018 – 2023',
            title: 'S1 Sistem Informasi (S.Kom.)',
            institution: 'Universitas Negeri Gorontalo',
            desc: 'IPK 3.43 — Pemegang Hak Cipta HAKI RI 2023 untuk Sistem Pengelolaan Sarana Laboratorium FT UNG.'
        },
        {
            year: '2015 – 2018',
            title: 'Teknik Komputer & Jaringan (TKJ)',
            institution: 'SMK Negeri 4 Kota Gorontalo',
            desc: 'Peserta LKS IT Networking 2018. Fokus pada routing MikroTik, Cisco, dan administrasi server Linux.'
        }
    ];

    const experience = [
        {
            year: '2025 – Sekarang',
            title: 'L1 Security Engineer',
            company: 'SOC & Endpoint Security Operations (SentinelOne XDR)',
            desc: 'Memantau alert keamanan secara berkala, melakukan triage awal insiden, mengelola kebijakan endpoint SentinelOne XDR, melakukan hardening server Linux VPS, serta menyusun automasi isolasi saat muncul aktivitas mencurigakan.'
        },
        {
            year: '2024 – Sekarang',
            title: 'Founder & Lead Architect',
            company: 'PT SAMRIFA STUDIO TEKNOLOGI (samrifa.com)',
            desc: 'Membangun dan mengelola software studio berbadan hukum PT Perorangan. Menangani arsitektur produk SaaS internal, sistem web custom klien, otomasi WhatsApp, serta infrastruktur server produksi.'
        },
        {
            year: 'Mar 2026 – Sekarang',
            title: 'Backend & IoT Engineer',
            company: 'NetraHome (Smart Home Telemetry)',
            desc: 'Merancang backend Express.js untuk menerima data sensor real-time lewat EMQX MQTT Broker dengan enkripsi TLS/ACL, serta menyediakan REST API & WebSocket untuk aplikasi web Vue.js dan mobile Flutter.'
        },
        {
            year: 'Jan – Mei 2024',
            title: 'Backend Web Developer',
            company: 'Alps Studio',
            desc: 'Mengembangkan RESTful API menggunakan Laravel dan Express.js, merancang skema PostgreSQL/MySQL, serta menangani deployment ke server Linux VPS.'
        },
        {
            year: '2022 – 2024',
            title: 'Tenaga Teknis Jaringan & Server',
            company: 'Dinas Komunikasi & Informatika Bone Bolango',
            desc: 'Mengelola jaringan lokal OPD, instalasi server Linux, pemantauan bandwidth, dan troubleshooting perangkat MikroTik/Cisco.'
        },
        {
            year: '2022 – 2024',
            title: 'Operator Komputer & Internal Developer',
            company: 'Dinas Kesehatan Kota Gorontalo',
            desc: 'Membangun aplikasi internal pendataan pegawai dan membantu pengelolaan basis data pelaporan kesehatan daerah.'
        },
        {
            year: '2019 – 2023',
            title: 'Asisten Laboratorium Komputer',
            company: 'Teknik Informatika — Universitas Negeri Gorontalo',
            desc: 'Mengelola server lokal laboratorium, perawatan jaringan komputer praktikum, serta pemantauan sistem CCTV.'
        }
    ];

    const projects = [
        {
            id: 'server-guardian',
            title: 'Server Guardian Monitor',
            badge: 'Open Source',
            categories: ['security', 'selfhosted'],
            year: '2026',
            icon: 'shield-check',
            accent: 'emerald',
            stackShort: ['Python', 'Linux', 'Fail2Ban', 'AES-256'],
            desc: 'Tool monitoring & active-defense ringan untuk server Linux: pantau CPU/RAM/Disk/Docker, mitigasi serangan otomatis, Fail2Ban, dan backup offsite terenkripsi AES-256 ke Telegram.',
            overview: 'Server Guardian Monitor lahir dari kebutuhan praktis menjaga server produksi Linux berkapasitas terbatas agar tetap aman tanpa memakan banyak RAM. Sistem menggabungkan pemantauan kesehatan resource & kontainer Docker dengan deteksi intrusi aktif, penutupan celah brute-force lewat Fail2Ban, serta backup terjadwal terenkripsi AES-256 langsung ke Telegram.',
            tech: 'Python 3, Linux Systemd, Docker API, Fail2Ban, AES-256 Encryption, Telegram Bot API',
            role: 'Creator & Security Engineer',
            liveUrl: 'https://github.com/salman-mustapa/server-guardian-monitor',
            liveLabel: 'Lihat Repo di GitHub',
            challenges: [
                'Active SOC Auto-Mitigation: Mendeteksi anomali autentikasi SSH dan layanan yang bermasalah lalu memicu mitigasi serta notifikasi real-time.',
                'Jejak Memori Sangat Ringan: Didesain agar tidak membebani server 8 GB RAM yang menjalankan puluhan kontainer Docker produksi.',
                'Offsite Backup Terenkripsi: Arsip konfigurasi penting dienkripsi dengan AES-256 sebelum dikirim otomatis sebagai cadangan offsite.'
            ]
        },
        {
            id: 'rumahhub',
            title: 'RumahHub Portal PWA',
            badge: 'Open Source',
            categories: ['selfhosted', 'backend'],
            year: '2026',
            icon: 'layout-grid',
            accent: 'teal',
            stackShort: ['Python 3 Stdlib', 'PWA', 'Docker', '~25MB RAM'],
            desc: 'Portal homelab & layanan rumah satu pintu berbasis PWA yang dibangun murni dengan Python 3 stdlib (~25 MB RAM) untuk mengakses RumahCam, RumahTV, Immich, router, dan kesehatan server.',
            overview: 'RumahHub menyatukan seluruh layanan lokal dan homelab ke dalam satu antarmuka PWA yang bersih dan cepat. Tanpa ketergantungan framework berat, aplikasi berjalan stabil dengan konsumsi memori sekitar 25 MB sambil menampilkan status layanan secara live.',
            tech: 'Python 3 Standard Library, Progressive Web App (PWA), Docker Multi-Arch, HTML/CSS/JS',
            role: 'Creator & Backend Engineer',
            liveUrl: 'https://github.com/salman-mustapa/rumahhub',
            liveLabel: 'Lihat Repo di GitHub',
            challenges: [
                'Zero-Dependency Backend: Dibangun dengan Python stdlib agar startup instan, mudah diaudit keamanannya, dan hemat RAM.',
                'Akses Satu Pintu Responsif: Menyatukan tautan layanan CCTV, TV lokal, galeri Immich, router, dan metrik kesehatan server dalam satu dashboard.'
            ]
        },
        {
            id: 'rumahcam',
            title: 'RumahCam CCTV VMS & Recorder',
            badge: 'Open Source',
            categories: ['selfhosted', 'security'],
            year: '2026',
            icon: 'video',
            accent: 'cyan',
            stackShort: ['WebRTC/MSE', 'FFmpeg', 'Tailscale', 'Telegram'],
            desc: 'Sistem VMS CCTV self-hosted untuk 1–64 kamera dengan streaming WebRTC/MSE latensi rendah, rekaman MP4 lokal 24/7, auto-discovery LAN, kontrol PTZ, dan klip alert Telegram.',
            overview: 'RumahCam dirancang sebagai pengganti NVR proprietary yang mahal. Mendukung deteksi kamera otomatis di jaringan LAN, tampilan fullscreen dengan kontrol PTZ, akses jarak jauh yang aman via Tailscale tanpa buka port publik, serta pengiriman klip peringatan ke Telegram.',
            tech: 'WebRTC / MSE Streaming, FFmpeg, RTSP/ONVIF, Tailscale, Docker, Telegram Alerts',
            role: 'Creator & Systems Engineer',
            liveUrl: 'https://github.com/salman-mustapa/rumahcam',
            liveLabel: 'Lihat Repo di GitHub',
            challenges: [
                'Latensi Rendah WebRTC/MSE: Memastikan siaran langsung multi-kamera tetap mulus di browser desktop maupun ponsel.',
                'Keamanan Akses Jarak Jauh: Menggunakan Tailscale private mesh sehingga kamera tidak perlu diekspos langsung ke internet publik.'
            ]
        },
        {
            id: 'rumahtv',
            title: 'RumahTV Live TV & Video PWA',
            badge: 'Open Source',
            categories: ['selfhosted', 'backend'],
            year: '2026',
            icon: 'tv',
            accent: 'emerald',
            stackShort: ['PWA', 'HLS Proxy', 'HMAC Anti-SSRF', 'M3U'],
            desc: 'Portal Live TV & Video self-hosted bergaya Android TV: 90+ kanal FTA HLS terverifikasi, pencarian YouTube Live 1080p, proxy HLS berproteksi HMAC anti-SSRF, dan ekspor playlist M3U.',
            overview: 'RumahTV menghadirkan pengalaman menonton siaran TV lokal dan YouTube Live dari server rumah sendiri. Di balik layarnya, proxy streaming dilengkapi tanda tangan HMAC dan validasi host ketat untuk mencegah serangan SSRF.',
            tech: 'Python, HLS Streaming Proxy, HMAC Anti-SSRF Verification, PWA, M3U Export, Docker',
            role: 'Creator & Security-Focused Backend Dev',
            liveUrl: 'https://github.com/salman-mustapa/rumahtv',
            liveLabel: 'Lihat Repo di GitHub',
            challenges: [
                'Proteksi HMAC Anti-SSRF: Setiap permintaan proxy divalidasi kriptografis dan dibatasi agar tidak bisa disalahgunakan memindai jaringan internal.',
                'Antarmuka Ramah TV & Mobile: Navigasi bersih yang enak dipakai di ponsel, browser, maupun diekspor ke STB lewat M3U.'
            ]
        },
        {
            id: 'netrahome',
            title: 'NetraHome IoT Telemetry Platform',
            badge: 'Production',
            categories: ['selfhosted', 'backend'],
            year: '2026',
            icon: 'cpu',
            accent: 'teal',
            stackShort: ['Express.js', 'EMQX MQTT', 'PostgreSQL', 'WebSocket'],
            desc: 'Backend ingesti data sensor smart home real-time menggunakan Express.js dan EMQX MQTT Broker berenkripsi TLS/ACL, terhubung ke dashboard Vue.js dan aplikasi Flutter.',
            overview: 'NetraHome berfokus pada penerimaan dan pengolahan data sensor rumah pintar secara real-time dengan latensi di bawah 50 ms. Komunikasi antar perangkat diamankan dengan TLS/SSL serta otentikasi ACL di EMQX MQTT Broker, lalu disimpan rapi ke PostgreSQL.',
            tech: 'Node.js, Express.js, EMQX MQTT Broker, PostgreSQL, WebSockets, Vue.js & Flutter API',
            role: 'Backend & IoT Telemetry Engineer',
            liveUrl: '',
            challenges: [
                'Ingesti Berkecepatan Tinggi: Menyetel EMQX Broker dan worker Express.js agar ribuan pesan sensor tetap tercatat tanpa kehilangan paket.',
                'API Lintas Platform: Menyediakan endpoint REST dan WebSocket yang konsisten untuk web dashboard Vue.js maupun aplikasi mobile Flutter.'
            ]
        },
        {
            id: 'sentinelone',
            title: 'SentinelOne XDR & VPS Hardening',
            badge: 'Security Ops',
            categories: ['security'],
            year: '2025 – 2026',
            icon: 'shield-alert',
            accent: 'emerald',
            stackShort: ['SentinelOne XDR', 'L1 SOC', 'UFW', 'Linux'],
            desc: 'Implementasi SentinelOne XDR dan prosedur hardening pada server produksi Linux VPS untuk visibilitas proses real-time, triage alert L1, serta mitigasi ancaman malware.',
            overview: 'Penerapan perlindungan endpoint berstandar enterprise di atas infrastruktur Linux VPS. Mencakup penataan policy SentinelOne agent, pemantauan telemetri konsol SOC, pengetatan SSH & firewall UFW, serta skrip isolasi cepat ketika terdeteksi anomali.',
            tech: 'SentinelOne XDR Agent, Linux Hardening (Ubuntu/Debian), UFW Firewall, Syslog, Bash',
            role: 'L1 Security Engineer',
            liveUrl: '',
            challenges: [
                'Keseimbangan Keamanan & Performa: Menyetel pengecualian dan policy agent agar proteksi berjalan penuh tanpa mengganggu throughput backend.',
                'Triage & Respon Cepat: Menyusun alur pemeriksaan log dan isolasi jaringan agar insiden bisa ditahan sedini mungkin.'
            ]
        },
        {
            id: 'samrifa',
            title: 'PT SAMRIFA STUDIO TEKNOLOGI',
            badge: 'Company',
            categories: ['backend', 'security'],
            year: '2024 – 2026',
            icon: 'building-2',
            accent: 'emerald',
            stackShort: ['Laravel', 'Multi-Device WA', 'SEO/GEO', 'Nginx'],
            desc: 'Platform resmi dan ekosistem layanan PT SAMRIFA STUDIO TEKNOLOGI (samrifa.com): portal produk SaaS, sistem CRM leads, 1-pintu WhatsApp gateway, dan blog teknikal.',
            overview: 'Platform utama PT SAMRIFA STUDIO TEKNOLOGI yang menjadi pusat informasi layanan studio, katalog produk siap pakai (NetMon, Catet Aja, Lapak, SakuBio), serta tulang punggung integrasi konsultasi otomatis yang tersambung ke CRM dan WhatsApp Gateway.',
            tech: 'PHP Laravel, Tailwind CSS, MySQL, Nginx SSL, GoWA Multi-Device, SEO & GEO Optimization',
            role: 'Founder & Lead Architect',
            liveUrl: 'https://samrifa.com',
            liveLabel: 'Kunjungi samrifa.com',
            challenges: [
                'Integrasi Ekosistem Multi-Aplikasi: Menghubungkan situs utama, sistem CRM Leads, analitik Umami, dan gateway WhatsApp dalam satu arsitektur rapi.',
                'Keamanan & Optimasi Pencarian: Dilengkapi security headers, proteksi bot, serta struktur SEO dan GEO untuk mesin pencari maupun AI.'
            ]
        },
        {
            id: 'antropometri',
            title: 'Calculators IMT / Antropometri',
            badge: 'HAKI 2026',
            categories: ['backend', 'haki'],
            year: '2026',
            icon: 'calculator',
            accent: 'teal',
            stackShort: ['Android', 'WHO Z-Score', 'Web Live', 'HAKI RI'],
            desc: 'Aplikasi Android & Web kalkulator antropometri dan status gizi berbasis standar WHO untuk penelitian dosen. Rilis di Play Store dan tercatat resmi di HAKI RI No. 001297659.',
            overview: 'Dibangun untuk membantu pengukuran status gizi (TB/U, BB/U, BB/TB, IMT) secara akurat mengikuti kurva standar WHO. Aplikasi tersedia di Google Play Store dan versi web publik di antropometri.samrifa.com.',
            tech: 'Android SDK, Web App, REST API, Algoritma Z-Score WHO',
            role: 'Full-Stack & Android Developer',
            liveUrl: 'https://antropometri.samrifa.com',
            liveLabel: 'Buka Web Live',
            challenges: [
                'Presisi Perhitungan WHO: Menerjemahkan tabel referensi LMS WHO ke dalam kalkulasi Z-Score yang akurat di berbagai kelompok usia.',
                'Publikasi & Legalitas Karya: Rilis resmi di Google Play Store dan memperoleh Surat Pencatatan Ciptaan HAKI Kemenkumham RI No. 001297659.'
            ]
        },
        {
            id: 'lab-ft-ung',
            title: 'Sistem Sarana Lab FT UNG',
            badge: 'HAKI 2023',
            categories: ['backend', 'haki'],
            year: '2023',
            icon: 'qr-code',
            accent: 'cyan',
            stackShort: ['Android', 'Laravel', 'QR-Code', 'HAKI RI'],
            desc: 'Aplikasi manajemen inventaris, peminjaman, dan perawatan alat laboratorium Fakultas Teknik UNG berbasis Android QR-Code & Web. Tercatat di HAKI RI No. 000480059.',
            overview: 'Mempermudah asisten laboratorium, dosen, dan mahasiswa dalam melacak ketersediaan serta kondisi perangkat praktikum menggunakan pemindaian QR-Code yang terhubung ke backend Laravel.',
            tech: 'Android SDK, PHP Laravel, MySQL, QR-Code Scanner',
            role: 'Full-Stack Developer (Skripsi S.Kom.)',
            liveUrl: '',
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
            accent: 'emerald',
            stackShort: ['Laravel', 'MikroTik API', 'MySQL', 'HAKI RI'],
            desc: 'Sistem Informasi Layanan Internet Masyarakat (SILET) untuk pengawasan titik Wi-Fi publik dan pelaporan gangguan jaringan Diskominfo Bone Bolango. HAKI RI No. 000269388.',
            overview: 'Dikembangkan untuk membantu tim teknis Diskominfo Kabupaten Bone Bolango memantau status layanan internet publik dan menindaklanjuti pengaduan masyarakat secara terstruktur.',
            tech: 'PHP Laravel, MySQL, MikroTik API, Web Dashboard',
            role: 'Backend & Web Developer',
            liveUrl: '',
            challenges: [
                'Integrasi Router MikroTik: Mengambil status titik layanan jaringan secara langsung agar tim lapangan cepat mengetahui lokasi gangguan.',
                'Transparansi Pengaduan: Menyusun alur laporan warga dari masuk hingga selesai ditangani.'
            ]
        }
    ];

    // Expose projects for detail.html
    window.additionalProjectsData = projects;

    // =========================================================================
    // Helper: Escape HTML safely
    // =========================================================================
    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // =========================================================================
    // Theme Toggle
    // =========================================================================
    function initThemeToggle() {
        const html = document.documentElement;
        const buttons = document.querySelectorAll('#theme-toggle, #theme-toggle-mobile');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                html.classList.toggle('dark');
                localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
                if (window.lucide) window.lucide.createIcons();
            });
        });
    }

    // =========================================================================
    // Scroll Progress + Active Navbar Section Tracking + Header Elevation
    // =========================================================================
    function initScrollFeatures() {
        const progressEl = document.getElementById('scroll-progress');
        const siteHeader = document.getElementById('site-header');
        const sectionIds = ['hero', 'profil', 'keahlian', 'projek', 'artikel', 'kontak'];
        const desktopLinks = document.querySelectorAll('header nav a[href^="#"]');
        const mobileLinks = document.querySelectorAll('nav.md\\:hidden a[href^="#"]');

        function onScroll() {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            if (siteHeader) {
                siteHeader.classList.toggle('is-scrolled', scrollTop > 12);
            }
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (progressEl && docHeight > 0) {
                const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
                progressEl.style.width = pct.toFixed(1) + '%';
            }

            let current = 'hero';
            const offset = scrollTop + 140;
            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (el && el.offsetTop <= offset) {
                    current = id;
                }
            }

            desktopLinks.forEach(link => {
                const target = link.getAttribute('href').slice(1);
                link.classList.toggle('is-active', target === current);
            });
            mobileLinks.forEach(link => {
                const target = link.getAttribute('href').slice(1);
                link.classList.toggle('is-active', target === current);
            });
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // =========================================================================
    // Smooth Reveal Observer (called AFTER dynamic rendering so EVERY card animates smoothly!)
    // =========================================================================
    let revealObserver = null;

    function initRevealObserver() {
        const targets = document.querySelectorAll('.reveal:not(.is-visible)');
        if (!targets.length) return;

        if (!('IntersectionObserver' in window)) {
            targets.forEach(el => el.classList.add('is-visible'));
            return;
        }

        if (!revealObserver) {
            revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
        }

        targets.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
                el.classList.add('is-visible');
            } else {
                revealObserver.observe(el);
            }
        });
    }

    // =========================================================================
    // Render Skills (4 Clean Equal-Height Pillars), Certifications, Education & Career
    // =========================================================================
    function renderSkills() {
        const container = document.getElementById('skills-container');
        if (!container) return;

        container.innerHTML = skillGroups.map((group, idx) => `
            <div class="surface-card surface-card-interactive border-t-2 border-t-emerald-500/70 p-5 flex flex-col justify-between gap-4 reveal ${idx > 0 ? 'reveal-delay-' + Math.min(idx, 3) : ''}">
                <div class="space-y-4">
                    <div class="flex items-center justify-between gap-2">
                        <div class="w-9 h-9 rounded-md bg-emerald-500/12 text-emerald-500 flex items-center justify-center shrink-0">
                            <i data-lucide="${group.icon}" class="w-4 h-4"></i>
                        </div>
                        <span class="font-mono text-[11px] text-slate-400">0${idx + 1}</span>
                    </div>
                    <h3 class="font-bold text-base text-slate-900 dark:text-slate-100">${escapeHtml(group.title)}</h3>
                    <ul class="space-y-2 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300">
                        ${group.items.map(item => `
                            <li class="flex items-start gap-2">
                                <span class="w-1.5 h-1.5 rounded-sm bg-emerald-500 mt-1.5 shrink-0"></span>
                                <span class="leading-snug">${escapeHtml(item)}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `).join('');
    }

    function renderCertificationsAndEducation() {
        const eduEl = document.getElementById('education-container');
        if (eduEl) {
            eduEl.innerHTML = education.map(item => `
                <div class="surface-card p-5 space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                        <h4 class="font-bold text-sm sm:text-[15px] text-slate-900 dark:text-slate-100">${escapeHtml(item.title)}</h4>
                        <span class="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 shrink-0">${escapeHtml(item.year)}</span>
                    </div>
                    <p class="text-xs font-semibold text-slate-600 dark:text-slate-400">${escapeHtml(item.institution)}</p>
                    <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">${escapeHtml(item.desc)}</p>
                </div>
            `).join('');
        }

        const certEl = document.getElementById('certifications-container');
        if (certEl) {
            certEl.innerHTML = `
                <div class="surface-card p-5 space-y-4">
                    <div class="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800 pb-3">
                        <h4 class="font-bold text-sm text-slate-900 dark:text-slate-100">Sertifikasi Resmi</h4>
                        <span class="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">BNSP &middot; Dicoding &middot; IDN</span>
                    </div>
                    <div class="space-y-3.5">
                        ${certifications.map(group => `
                            <div class="space-y-1">
                                <span class="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">${escapeHtml(group.year)}</span>
                                <ul class="space-y-1 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300">
                                    ${group.items.map(item => `<li class="flex items-start gap-2"><span class="text-emerald-500 mt-0.5">&bull;</span><span>${escapeHtml(item)}</span></li>`).join('')}
                                </ul>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
    }

    function renderExperience(showAll) {
        const container = document.getElementById('experience-container');
        const moreWrap = document.getElementById('experience-more-wrap');
        if (!container) return;

        const visible = showAll ? experience : experience.slice(0, 4);
        container.innerHTML = visible.map((item, idx) => `
            <div class="relative surface-card surface-card-interactive p-5 space-y-1.5 ${idx === 0 ? 'border-emerald-500/40' : ''}">
                <span class="timeline-node" aria-hidden="true"></span>
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">${escapeHtml(item.year)}</span>
                    ${idx === 0 ? '<span class="px-2 py-0.5 rounded bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 text-[10px] font-mono font-semibold">Peran Aktif</span>' : ''}
                </div>
                <h4 class="font-bold text-base text-slate-900 dark:text-slate-100">${escapeHtml(item.title)}</h4>
                <p class="text-xs font-semibold text-slate-600 dark:text-slate-400">${escapeHtml(item.company)}</p>
                <p class="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed pt-1 prose-justify">${escapeHtml(item.desc)}</p>
            </div>
        `).join('');

        if (moreWrap) {
            if (!showAll && experience.length > 4) {
                moreWrap.classList.remove('hidden');
            } else {
                moreWrap.classList.add('hidden');
            }
        }
    }

    // =========================================================================
    // Render Projects with Engineered Cover Visuals (Zero Broken External Stock)
    // =========================================================================
    function renderProjects(category) {
        const grid = document.getElementById('project-grid');
        if (!grid) return;

        const list = category === 'all'
            ? projects
            : projects.filter(p => p.categories.includes(category));

        grid.innerHTML = list.map((p, index) => `
            <article class="surface-card surface-card-interactive project-card-enter overflow-hidden flex flex-col justify-between" style="animation-delay: ${Math.min(index * 45, 240)}ms">
                <div>
                    <div class="cover-grid-bg relative px-5 pt-4 pb-4 bg-slate-50 dark:bg-zinc-900/90 border-b border-slate-200/70 dark:border-white/5">
                        <div class="flex items-center justify-between gap-2 mb-3">
                            <span class="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                                ${escapeHtml(p.badge)}
                            </span>
                            <span class="font-mono text-[11px] text-slate-500 dark:text-zinc-400">${escapeHtml(p.year)}</span>
                        </div>
                        <div class="flex items-center gap-3">
                            <div class="w-9 h-9 rounded-md bg-white dark:bg-zinc-950 border border-slate-200 dark:border-white/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                                <i data-lucide="${p.icon}" class="w-4 h-4"></i>
                            </div>
                            <h3 class="font-bold text-[15px] leading-snug text-slate-900 dark:text-zinc-100">
                                ${escapeHtml(p.title)}
                            </h3>
                        </div>
                    </div>

                    <div class="p-5 space-y-3.5">
                        <p class="text-xs sm:text-[13px] text-slate-600 dark:text-zinc-400 leading-relaxed">
                            ${escapeHtml(p.desc)}
                        </p>
                        <div class="flex flex-wrap gap-1.5">
                            ${p.stackShort.map(s => `
                                <span class="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border border-slate-200/70 dark:border-white/5">
                                    ${escapeHtml(s)}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <div class="px-5 py-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-3">
                    <a href="detail.html?id=${encodeURIComponent(p.id)}"
                        class="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1">
                        <span>Lihat detail</span>
                        <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                    </a>
                    ${p.liveUrl ? `
                        <a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer"
                            class="text-xs font-medium text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 inline-flex items-center gap-1 transition-colors">
                            <span>${p.liveUrl.includes('github.com') ? 'GitHub' : 'Live'}</span>
                            <i data-lucide="external-link" class="w-3 h-3"></i>
                        </a>
                    ` : ''}
                </div>
            </article>
        `).join('');

        if (window.lucide) window.lucide.createIcons();
    }

    function initProjectTabs() {
        const tabs = document.querySelectorAll('.project-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('is-active'));
                tab.classList.add('is-active');
                renderProjects(tab.dataset.category || 'all');
            });
        });
    }

    // =========================================================================
    // Live GitHub Stats Sync
    // =========================================================================
    async function fetchGitHubStats() {
        try {
            const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
            if (userRes.ok) {
                const user = await userRes.json();
                const repoCount = user.public_repos || 30;
                const elRepos = document.getElementById('github-repos');
                const elHeroRepos = document.getElementById('hero-github-repos');
                if (elRepos) elRepos.textContent = repoCount;
                if (elHeroRepos) elHeroRepos.textContent = repoCount;
            }

            const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`);
            if (reposRes.ok) {
                const repos = await reposRes.json();
                const stars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
                const elStars = document.getElementById('github-stars');
                if (elStars) elStars.textContent = stars;
            }
        } catch (_) {
            // Keep graceful fallback values
        }

        try {
            const contribRes = await fetch(`https://github-contributions-api.deno.dev/${GITHUB_USERNAME}.json`);
            if (contribRes.ok) {
                const data = await contribRes.json();
                const elContrib = document.getElementById('github-total-contributions');
                if (data.totalContributions && elContrib) {
                    elContrib.textContent = Number(data.totalContributions).toLocaleString('id-ID');
                }
            }
        } catch (_) {
            // Keep graceful fallback values
        }
    }

    // =========================================================================
    // Smart Project Inquiry Form (Database + Personal GoWA + AI + Leads CRM)
    // =========================================================================
    function initInquiryForm() {
        const form = document.getElementById('portfolio-inquiry-form');
        const feedback = document.getElementById('form-feedback');
        const submitBtn = document.getElementById('btn-submit-inquiry');
        const submitLabel = document.getElementById('btn-submit-label');
        const emailBtn = document.getElementById('btn-send-email');

        if (!form) return;

        function showFeedback(type, html) {
            if (!feedback) return;
            feedback.classList.remove('hidden',
                'bg-emerald-500/10', 'border-emerald-500/30', 'text-emerald-800', 'dark:text-emerald-300',
                'bg-red-500/10', 'border-red-500/30', 'text-red-700', 'dark:text-red-300',
                'bg-amber-500/10', 'border-amber-500/30', 'text-amber-800', 'dark:text-amber-300'
            );
            feedback.classList.add('border');
            if (type === 'success') {
                feedback.classList.add('bg-emerald-500/10', 'border-emerald-500/30', 'text-emerald-800', 'dark:text-emerald-300');
            } else if (type === 'warning') {
                feedback.classList.add('bg-amber-500/10', 'border-amber-500/30', 'text-amber-800', 'dark:text-amber-300');
            } else {
                feedback.classList.add('bg-red-500/10', 'border-red-500/30', 'text-red-700', 'dark:text-red-300');
            }
            feedback.innerHTML = html;
        }

        function buildManualWaUrl(payload) {
            const companyText = payload.company ? ` (${payload.company})` : '';
            const text = `Halo Mas Salman / Tim SAMRIFA, saya ${payload.name}${companyText}.\n`
                + `Saya baru mengisi form di salman-mustapa.my.id terkait ${payload.category}.\n`
                + `No. WA: ${payload.phone}\n\n`
                + `Kebutuhan saya:\n${payload.message}`;
            return `https://wa.me/${OFFICIAL_WA_NUMBER}?text=${encodeURIComponent(text)}`;
        }

        form.addEventListener('submit', async (event) => {
            event.preventDefault();

            const payload = {
                name: (document.getElementById('req-name')?.value || '').trim(),
                phone: (document.getElementById('req-phone')?.value || '').trim(),
                company: (document.getElementById('req-company')?.value || '').trim(),
                email: (document.getElementById('req-email')?.value || '').trim(),
                category: (document.getElementById('req-category')?.value || '').trim(),
                message: (document.getElementById('req-desc')?.value || '').trim(),
                website_hp: (document.getElementById('req-website-hp')?.value || '').trim(),
            };

            if (payload.name.length < 2) {
                showFeedback('error', 'Mohon isi nama lengkap Anda terlebih dahulu.');
                document.getElementById('req-name')?.focus();
                return;
            }
            if (payload.phone.replace(/[^0-9]/g, '').length < 9) {
                showFeedback('error', 'Mohon masukkan nomor WhatsApp aktif (contoh: 0821xxxxxxxx).');
                document.getElementById('req-phone')?.focus();
                return;
            }
            if (payload.message.length < 8) {
                showFeedback('error', 'Ceritakan sedikit lebih detail kebutuhan Anda (minimal 8 karakter).');
                document.getElementById('req-desc')?.focus();
                return;
            }

            if (submitBtn) submitBtn.disabled = true;
            if (submitLabel) submitLabel.textContent = 'Menyimpan & mengirim WA...';

            try {
                const res = await fetch(PORTFOLIO_API_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    },
                    body: JSON.stringify(payload),
                });

                const data = await res.json().catch(() => ({}));

                if (!res.ok || !data.ok) {
                    const msg = data.message || 'Gagal memproses permintaan. Silakan periksa data Anda.';
                    showFeedback('error', escapeHtml(msg));
                    return;
                }

                const waUrl = data.fallback_wa_url || buildManualWaUrl(payload);

                if (data.whatsapp_sent) {
                    showFeedback('success', `
                        <p class="font-semibold">Tersimpan! Pesan balasan sudah terkirim ke WhatsApp Anda.</p>
                        <p class="text-xs mt-1 opacity-90">Cek chat masuk yang mengutip kebutuhan Anda tadi, lalu balas langsung di sana ya.</p>
                        <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer"
                           class="inline-flex items-center gap-1.5 mt-2 text-xs font-bold underline">
                           Buka WhatsApp sekarang &rarr;
                        </a>
                    `);
                } else {
                    showFeedback('warning', `
                        <p class="font-semibold">Permintaan Anda sudah tersimpan di sistem kami.</p>
                        <p class="text-xs mt-1 opacity-90">Klik tombol di bawah untuk langsung membuka obrolan WhatsApp (+62 852-9911-6574) dengan pesan yang sudah terisi:</p>
                        <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer"
                           class="inline-flex items-center gap-1.5 mt-2 px-3.5 py-2 rounded-md bg-[#25D366] text-white text-xs font-bold hover:bg-[#1fb857]">
                           Lanjut Chat di WhatsApp &rarr;
                        </a>
                    `);
                }

                form.reset();
            } catch (_) {
                const waUrl = buildManualWaUrl(payload);
                showFeedback('warning', `
                    <p class="font-semibold">Koneksi server sedang sibuk, tapi Anda tetap bisa langsung chat via WhatsApp.</p>
                    <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer"
                       class="inline-flex items-center gap-1.5 mt-2.5 px-3.5 py-2 rounded-lg bg-[#25D366] text-white text-xs font-bold hover:bg-[#1fb857]">
                       Kirim Pesan via WhatsApp &rarr;
                    </a>
                `);
            } finally {
                if (submitBtn) submitBtn.disabled = false;
                if (submitLabel) submitLabel.textContent = 'Kirim & Terima Balasan WA';
            }
        });

        if (emailBtn) {
            emailBtn.addEventListener('click', () => {
                const name = (document.getElementById('req-name')?.value || 'Calon Klien').trim();
                const category = (document.getElementById('req-category')?.value || 'Diskusi Proyek').trim();
                const desc = (document.getElementById('req-desc')?.value || 'Halo Mas Salman, saya ingin berdiskusi mengenai proyek.').trim();
                const subject = encodeURIComponent(`[salman-mustapa.my.id] ${category} - ${name}`);
                const body = encodeURIComponent(`Halo Mas Salman,\n\nNama: ${name}\nTopik: ${category}\n\nKebutuhan:\n${desc}\n\nTerima kasih.`);
                window.location.href = `mailto:id.salmanmustapa@gmail.com?subject=${subject}&body=${body}`;
            });
        }
    }

    // =========================================================================
    // Initialize on DOM Ready (Observe reveals AFTER rendering dynamic sections!)
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
        initThemeToggle();
        initScrollFeatures();
        renderSkills();
        renderCertificationsAndEducation();
        renderExperience(false);

        const moreBtn = document.getElementById('btn-more-experience');
        if (moreBtn) {
            moreBtn.addEventListener('click', () => {
                renderExperience(true);
                if (window.lucide) window.lucide.createIcons();
            });
        }

        renderProjects('all');
        initProjectTabs();
        initInquiryForm();
        fetchGitHubStats();
        initRevealObserver();

        if (window.lucide) {
            window.lucide.createIcons();
        }
    });
})();
