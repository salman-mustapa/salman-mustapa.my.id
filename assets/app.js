(function () {
    'use strict';

    const PORTFOLIO_API_ENDPOINT = 'https://samrifa.com/api/public/portfolio-inquiry';
    const PORTFOLIO_CHAT_ENDPOINT = 'https://samrifa.com/api/public/portfolio-chat';
    const PERSONAL_WA_NUMBER = '6282154488769';
    const SAMRIFA_WA_NUMBER = '6285299116574';
    const WA_ICON_SVG = '<svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>';
    const GITHUB_USERNAME = 'salman-mustapa';
    const SITE_ORIGIN = 'https://salman-mustapa.my.id';
    const DATA = window.PORTFOLIO_DATA || {
        skillGroups: [],
        certifications: [],
        education: [],
        experience: [],
        projects: [],
        articles: []
    };

    // =========================================================================
    // Security Utilities (XSS Guard, Strict Slug Allowlist, Safe URL, Phone Validation)
    // =========================================================================
    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function sanitizeSlug(raw) {
        const clean = String(raw || '').trim().toLowerCase();
        return /^[a-z0-9-]+$/.test(clean) ? clean : '';
    }

    function safeUrl(raw) {
        const str = String(raw || '').trim();
        if (!str) return '';
        if (str.startsWith('/') && !str.startsWith('//')) return str;
        try {
            const parsed = new URL(str);
            if (parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:') {
                return parsed.href;
            }
        } catch (_) {
            return '';
        }
        return '';
    }

    function normalizeAndValidatePhone(raw) {
        const trimmed = String(raw || '').trim();
        if (!trimmed) return { valid: false, normalized: '', reason: 'Nomor WhatsApp wajib diisi.' };
        if (/[a-zA-Z]/.test(trimmed)) {
            return { valid: false, normalized: '', reason: 'Nomor tidak boleh mengandung huruf.' };
        }
        let digits = trimmed.replace(/[^0-9]/g, '');
        if (digits.startsWith('0')) {
            digits = '62' + digits.slice(1);
        } else if (digits.startsWith('8') && digits.length <= 13) {
            digits = '62' + digits;
        }
        if (digits.length < 10 || digits.length > 15) {
            return { valid: false, normalized: '', reason: 'Panjang nomor harus 10–15 digit (contoh: 0821xxxxxxxx).' };
        }
        if (digits.startsWith('62') && !digits.startsWith('628')) {
            return { valid: false, normalized: '', reason: 'Gunakan nomor HP/WhatsApp aktif (diawali 08xx atau 628xx).' };
        }
        if (/^(\d)\1{7,}$/.test(digits.slice(2))) {
            return { valid: false, normalized: '', reason: 'Nomor WhatsApp tidak valid.' };
        }
        return { valid: true, normalized: digits, reason: '' };
    }

    function setPageMeta(title, description, path) {
        document.title = title;
        const metaDesc = document.getElementById('meta-description');
        const canonical = document.getElementById('meta-canonical');
        const ogTitle = document.getElementById('meta-og-title');
        const ogDesc = document.getElementById('meta-og-desc');
        const ogUrl = document.getElementById('meta-og-url');

        const fullUrl = SITE_ORIGIN + (path.startsWith('/') ? path : '/' + path);
        if (metaDesc) metaDesc.setAttribute('content', description);
        if (canonical) canonical.setAttribute('href', fullUrl);
        if (ogTitle) ogTitle.setAttribute('content', title);
        if (ogDesc) ogDesc.setAttribute('content', description);
        if (ogUrl) ogUrl.setAttribute('content', fullUrl);
    }

    // =========================================================================
    // Theme Toggle
    // =========================================================================
    function initThemeToggle() {
        const html = document.documentElement;
        document.querySelectorAll('#theme-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                html.classList.toggle('dark');
                localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
                if (window.lucide) window.lucide.createIcons();
            });
        });
    }

    // =========================================================================
    // Scroll Progress + Active Nav Highlight
    // =========================================================================
    let activeViewName = 'home';

    function setNavActive(key) {
        document.querySelectorAll('[data-nav]').forEach(el => {
            el.classList.toggle('is-active', el.getAttribute('data-nav') === key);
        });
    }

    function initScrollFeatures() {
        const progressEl = document.getElementById('scroll-progress');
        const siteHeader = document.getElementById('site-header');
        const homeSections = [
            { id: 'hero', nav: 'home' },
            { id: 'profil', nav: 'profil' },
            { id: 'keahlian', nav: 'keahlian' },
            { id: 'projek', nav: 'projek' },
            { id: 'artikel-preview', nav: 'artikel' },
            { id: 'kontak', nav: 'kontak' }
        ];

        function onScroll() {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            if (siteHeader) siteHeader.classList.toggle('is-scrolled', scrollTop > 12);

            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (progressEl && docHeight > 0) {
                const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
                progressEl.style.width = pct.toFixed(1) + '%';
            }

            if (activeViewName !== 'home') return;

            let currentNav = 'home';
            const offset = scrollTop + 160;
            for (const sec of homeSections) {
                const el = document.getElementById(sec.id);
                if (el && el.offsetTop <= offset) {
                    currentNav = sec.nav;
                }
            }
            setNavActive(currentNav);
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // =========================================================================
    // Smooth Scroll-Triggered Content Reveal Observer
    // =========================================================================
    let revealObserver = null;

    function initRevealObserver() {
        const targets = document.querySelectorAll('.reveal:not(.is-visible), .reveal-left:not(.is-visible), .reveal-right:not(.is-visible)');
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
            }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
        }

        targets.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.88 && rect.bottom > 0) {
                el.classList.add('is-visible');
            } else {
                revealObserver.observe(el);
            }
        });
    }

    // =========================================================================
    // Home View Dynamic Renderers
    // =========================================================================
    function renderSkills() {
        const container = document.getElementById('skills-container');
        if (!container) return;

        container.innerHTML = DATA.skillGroups.map((group, idx) => `
            <div class="surface-card surface-card-interactive border-t-2 border-t-emerald-500/75 p-5 flex flex-col justify-between gap-4 reveal ${idx > 0 ? 'reveal-delay-' + Math.min(idx, 3) : ''}">
                <div class="space-y-4">
                    <div class="flex items-center justify-between gap-2">
                        <div class="w-9 h-9 rounded-md bg-emerald-500/12 text-emerald-500 flex items-center justify-center shrink-0">
                            <i data-lucide="${escapeHtml(group.icon)}" class="w-4 h-4"></i>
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

    function renderEducationAndCerts() {
        const eduEl = document.getElementById('education-container');
        if (eduEl) {
            eduEl.innerHTML = DATA.education.map(item => `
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
                            <h4 class="font-bold text-sm text-slate-900 dark:text-slate-100">Pelatihan &amp; Sertifikasi</h4>
                            <span class="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">S1 &middot; CS &middot; BNSP</span>
                        </div>
                    <div class="space-y-3.5">
                        ${DATA.certifications.map(group => `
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

        const visible = showAll ? DATA.experience : DATA.experience.slice(0, 4);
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
            moreWrap.classList.toggle('hidden', showAll || DATA.experience.length <= 4);
        }
    }

    function renderProjects(category) {
        const grid = document.getElementById('project-grid');
        if (!grid) return;

        const list = category === 'all'
            ? DATA.projects
            : DATA.projects.filter(p => p.categories.includes(category));

        grid.innerHTML = list.map((p, idx) => {
            const href = '/projek/' + sanitizeSlug(p.id);
            const liveHref = safeUrl(p.liveUrl);
            const thumbSrc = safeUrl(p.image);
            return `
                <article class="surface-card surface-card-interactive project-card-enter overflow-hidden flex flex-col justify-between group" style="animation-delay: ${Math.min(idx * 50, 260)}ms">
                    <div>
                        ${thumbSrc ? `
                            <a href="${href}" data-spa-route="${href}" class="block relative aspect-[16/9] overflow-hidden bg-[#0c1018] border-b border-slate-200/70 dark:border-slate-800">
                                <img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(p.title)}" loading="lazy"
                                    class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                                <div class="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
                                    <span class="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#090b0f]/85 text-emerald-400 border border-emerald-500/35 backdrop-blur-xs">
                                        ${escapeHtml(p.badge)}
                                    </span>
                                    <span class="px-2 py-0.5 rounded font-mono text-[11px] bg-[#090b0f]/80 text-slate-300 border border-white/10 backdrop-blur-xs">${escapeHtml(p.year)}</span>
                                </div>
                            </a>
                        ` : `
                            <div class="cover-grid-bg relative px-5 pt-4 pb-4 bg-slate-50 dark:bg-[#0d1118] border-b border-slate-200/70 dark:border-slate-800">
                                <div class="flex items-center justify-between gap-2">
                                    <span class="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                                        ${escapeHtml(p.badge)}
                                    </span>
                                    <span class="font-mono text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(p.year)}</span>
                                </div>
                            </div>
                        `}

                        <div class="p-5 space-y-3">
                            <div class="flex items-center gap-2.5">
                                <div class="w-8 h-8 rounded-md bg-slate-100 dark:bg-[#0d1118] border border-slate-200 dark:border-slate-700 text-emerald-500 flex items-center justify-center shrink-0">
                                    <i data-lucide="${escapeHtml(p.icon)}" class="w-4 h-4"></i>
                                </div>
                                <h3 class="font-bold text-[15px] leading-snug text-slate-900 dark:text-slate-100">
                                    <a href="${href}" data-spa-route="${href}" class="hover:text-emerald-400 transition-colors">${escapeHtml(p.title)}</a>
                                </h3>
                            </div>
                            <p class="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                                ${escapeHtml(p.desc)}
                            </p>
                            <div class="flex flex-wrap gap-1.5">
                                ${p.stackShort.map(s => `
                                    <span class="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/60">
                                        ${escapeHtml(s)}
                                    </span>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <div class="px-5 py-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-3">
                        <a href="${href}" data-spa-route="${href}"
                            class="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1">
                            <span>Lihat detail lengkap</span>
                            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                        </a>
                        ${liveHref ? `
                            <a href="${escapeHtml(liveHref)}" target="_blank" rel="noopener noreferrer"
                                class="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1 transition-colors">
                                <span>${liveHref.includes('github.com') ? 'GitHub' : 'Live'}</span>
                                <i data-lucide="external-link" class="w-3 h-3"></i>
                            </a>
                        ` : ''}
                    </div>
                </article>
            `;
        }).join('');

        if (window.lucide) window.lucide.createIcons();
    }

    function renderHomeArticlesPreview() {
        const grid = document.getElementById('home-articles-grid');
        if (!grid) return;

        grid.innerHTML = DATA.articles.slice(0, 3).map((art, idx) => {
            const href = '/artikel/' + sanitizeSlug(art.slug);
            return `
                <article class="surface-card surface-card-interactive p-5 flex flex-col justify-between gap-4 reveal ${idx > 0 ? 'reveal-delay-' + idx : ''}">
                    <div class="space-y-2.5">
                        <div class="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            <span class="font-semibold text-emerald-700 dark:text-emerald-400">${escapeHtml(art.category)}</span>
                            <span>${escapeHtml(art.date)}</span>
                        </div>
                        <h3 class="font-bold text-base leading-snug text-slate-900 dark:text-slate-100">
                            <a href="${href}" data-spa-route="${href}" class="hover:text-emerald-400 transition-colors">${escapeHtml(art.title)}</a>
                        </h3>
                        <p class="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
                            ${escapeHtml(art.excerpt)}
                        </p>
                    </div>
                    <div class="flex items-center justify-between pt-3 border-t border-slate-200/70 dark:border-slate-800 text-xs">
                        <a href="${href}" data-spa-route="${href}" class="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1">
                            <span>Baca artikel</span>
                            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                        </a>
                        <span class="font-mono text-[11px] text-slate-400">${escapeHtml(art.readTime)}</span>
                    </div>
                </article>
            `;
        }).join('');
    }

    // =========================================================================
    // SPA View: Editorial Blog Index (/artikel)
    // =========================================================================
    let activeBlogCat = 'all';
    let blogSearchQuery = '';

    function renderBlogListView() {
        const tabsEl = document.getElementById('blog-category-tabs');
        const featEl = document.getElementById('blog-featured-slot');
        const gridEl = document.getElementById('blog-list-grid');
        if (!tabsEl || !featEl || !gridEl) return;

        const categories = ['all', ...Array.from(new Set(DATA.articles.map(a => a.category)))];
        tabsEl.innerHTML = categories.map(cat => `
            <button type="button" data-blog-cat="${escapeHtml(cat)}"
                class="blog-tab ${activeBlogCat === cat ? 'is-active' : ''} px-3.5 py-2 text-xs font-semibold">
                ${cat === 'all' ? 'Semua Artikel' : escapeHtml(cat)}
            </button>
        `).join('');

        tabsEl.querySelectorAll('[data-blog-cat]').forEach(btn => {
            btn.addEventListener('click', () => {
                activeBlogCat = btn.getAttribute('data-blog-cat') || 'all';
                renderBlogListView();
            });
        });

        const q = blogSearchQuery.trim().toLowerCase();
        const filtered = DATA.articles.filter(a => {
            const catMatch = activeBlogCat === 'all' || a.category === activeBlogCat;
            const textMatch = !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.category.toLowerCase().includes(q);
            return catMatch && textMatch;
        });

        if (!filtered.length) {
            featEl.innerHTML = '';
            gridEl.innerHTML = `<div class="surface-card p-8 text-center text-sm text-slate-500 dark:text-slate-400 col-span-full">Tidak ada artikel yang cocok dengan pencarian Anda.</div>`;
            return;
        }

        const [featured, ...rest] = filtered;
        const featHref = '/artikel/' + sanitizeSlug(featured.slug);
        const featRepo = safeUrl(featured.repoUrl);

        featEl.innerHTML = `
            <article class="surface-card surface-card-interactive border-l-4 border-l-emerald-500 p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
                <div class="lg:col-span-8 space-y-3">
                    <div class="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                        <span class="px-2 py-0.5 rounded bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 font-semibold">Artikel Pilihan</span>
                        <span class="text-emerald-600 dark:text-emerald-400 font-semibold">${escapeHtml(featured.category)}</span>
                        <span class="text-slate-400">&middot;</span>
                        <span class="text-slate-500 dark:text-slate-400">${escapeHtml(featured.date)}</span>
                        <span class="text-slate-400">&middot;</span>
                        <span class="text-slate-500 dark:text-slate-400">${escapeHtml(featured.readTime)}</span>
                    </div>
                    <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 leading-snug">
                        <a href="${featHref}" data-spa-route="${featHref}" class="hover:text-emerald-400 transition-colors">${escapeHtml(featured.title)}</a>
                    </h2>
                    <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed prose-justify">
                        ${escapeHtml(featured.excerpt)}
                    </p>
                </div>
                <div class="lg:col-span-4 flex flex-col gap-2.5 lg:items-end">
                    <a href="${featHref}" data-spa-route="${featHref}" class="btn-primary-cta px-5 py-2.5 text-sm inline-flex items-center justify-center gap-2 w-full lg:w-auto">
                        <span>Baca Selengkapnya</span>
                        <i data-lucide="arrow-right" class="w-4 h-4"></i>
                    </a>
                    ${featRepo ? `
                        <a href="${escapeHtml(featRepo)}" target="_blank" rel="noopener noreferrer" class="btn-secondary-cta px-4 py-2 text-xs inline-flex items-center justify-center gap-1.5 w-full lg:w-auto font-mono">
                            <span>${escapeHtml(featured.repoName || 'Repository GitHub')}</span>
                            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                        </a>
                    ` : ''}
                </div>
            </article>
        `;

        gridEl.innerHTML = rest.map((art, idx) => {
            const href = '/artikel/' + sanitizeSlug(art.slug);
            return `
                <article class="surface-card surface-card-interactive project-card-enter p-5 flex flex-col justify-between gap-4" style="animation-delay: ${idx * 60}ms">
                    <div class="space-y-2.5">
                        <div class="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            <span class="font-semibold text-emerald-700 dark:text-emerald-400">${escapeHtml(art.category)}</span>
                            <span>${escapeHtml(art.date)}</span>
                        </div>
                        <h3 class="font-bold text-base leading-snug text-slate-900 dark:text-slate-100">
                            <a href="${href}" data-spa-route="${href}" class="hover:text-emerald-400 transition-colors">${escapeHtml(art.title)}</a>
                        </h3>
                        <p class="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(art.excerpt)}</p>
                    </div>
                    <div class="flex items-center justify-between pt-3 border-t border-slate-200/70 dark:border-slate-800 text-xs">
                        <a href="${href}" data-spa-route="${href}" class="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1">
                            <span>Baca artikel</span>
                            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                        </a>
                        <span class="font-mono text-[11px] text-slate-400">${escapeHtml(art.readTime)}</span>
                    </div>
                </article>
            `;
        }).join('');

        if (window.lucide) window.lucide.createIcons();
    }

    // =========================================================================
    // SPA View: Editorial Blog Reader (/artikel/<slug>)
    // =========================================================================
    function renderBlogDetailView(slug) {
        const root = document.getElementById('blog-detail-root');
        if (!root) return;

        const cleanSlug = sanitizeSlug(slug);
        const art = DATA.articles.find(a => a.slug === cleanSlug) || DATA.articles[0];
        if (!art) return;

        setPageMeta(
            art.title + ' — Salman Mustapa, S.Kom.',
            art.excerpt,
            '/artikel/' + art.slug
        );

        const repoHref = safeUrl(art.repoUrl);
        const relatedProjectHref = art.projectId ? '/projek/' + sanitizeSlug(art.projectId) : '';
        const otherArticles = DATA.articles.filter(a => a.slug !== art.slug);

        root.innerHTML = `
            <div class="space-y-8">
                <!-- Breadcrumb -->
                <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <a href="/" data-spa-route="/" class="hover:text-emerald-400">Beranda</a>
                    <span>/</span>
                    <a href="/artikel" data-spa-route="/artikel" class="hover:text-emerald-400">Artikel</a>
                    <span>/</span>
                    <span class="text-emerald-600 dark:text-emerald-400">${escapeHtml(art.category)}</span>
                </nav>

                <!-- Editorial Header -->
                <header class="surface-card cover-grid-bg p-6 sm:p-9 space-y-5">
                    <div class="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                        <span class="px-2.5 py-0.5 rounded bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 font-semibold">${escapeHtml(art.category)}</span>
                        <span class="text-slate-500 dark:text-slate-400">${escapeHtml(art.date)}</span>
                        <span class="text-slate-400">&middot;</span>
                        <span class="text-slate-500 dark:text-slate-400">${escapeHtml(art.readTime)}</span>
                    </div>

                    <h1 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-slate-50 max-w-4xl">
                        ${escapeHtml(art.title)}
                    </h1>

                    <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                        ${escapeHtml(art.excerpt)}
                    </p>

                    <div class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                        <div class="flex items-center gap-3">
                            <img src="/assets/salman-icon.webp" width="40" height="40" alt="Salman Mustapa"
                                class="w-10 h-10 object-contain shrink-0">
                            <div>
                                <p class="text-xs font-bold text-slate-900 dark:text-slate-100">Salman Mustapa, S.Kom.</p>
                                <p class="text-[11px] text-slate-500 dark:text-slate-400">L1 Security Engineer &middot; Linux &amp; Laravel</p>
                            </div>
                        </div>

                        <div class="flex flex-wrap gap-2.5">
                            ${repoHref ? `
                                <a href="${escapeHtml(repoHref)}" target="_blank" rel="noopener noreferrer"
                                    class="btn-primary-cta px-3.5 py-2 text-xs inline-flex items-center gap-1.5 font-mono">
                                    <span>Repo: ${escapeHtml(art.repoName || 'GitHub')}</span>
                                    <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                                </a>
                            ` : ''}
                            ${relatedProjectHref ? `
                                <a href="${relatedProjectHref}" data-spa-route="${relatedProjectHref}"
                                    class="btn-secondary-cta px-3.5 py-2 text-xs inline-flex items-center gap-1.5">
                                    <span>Detail Projek</span>
                                    <i data-lucide="layers" class="w-3.5 h-3.5"></i>
                                </a>
                            ` : ''}
                        </div>
                    </div>
                </header>

                <!-- Article Body + Sticky TOC Sidebar -->
                <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    <article class="lg:col-span-8 surface-card p-6 sm:p-9 article-prose text-slate-700 dark:text-slate-300 text-[15px] sm:text-base">
                        ${art.body}

                        <div class="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                            <p class="text-xs text-slate-500 dark:text-slate-400">Punya pertanyaan soal arsitektur atau butuh bantuan implementasi serupa?</p>
                            <button type="button" data-open-wa-modal data-wa-context="${escapeHtml('Artikel: ' + art.title)}"
                                class="btn-primary-cta px-4 py-2 text-xs inline-flex items-center gap-1.5 cursor-pointer">
                                ${WA_ICON_SVG}
                                <span>Diskusi via WhatsApp</span>
                            </button>
                        </div>
                    </article>

                    <aside class="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
                        ${Array.isArray(art.toc) && art.toc.length ? `
                            <div class="surface-card p-5 space-y-3">
                                <p class="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">Daftar Isi</p>
                                <ul class="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                                    ${art.toc.map((item, i) => `
                                        <li>
                                            <a href="#${escapeHtml(item.id)}" class="hover:text-emerald-400 transition-colors flex items-start gap-2">
                                                <span class="font-mono text-emerald-500">0${i + 1}.</span>
                                                <span>${escapeHtml(item.label)}</span>
                                            </a>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        ` : ''}

                        <div class="surface-card p-5 space-y-3">
                            <p class="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">Artikel Lainnya</p>
                            <div class="space-y-2.5">
                                ${otherArticles.slice(0, 4).map(other => {
                                    const oHref = '/artikel/' + sanitizeSlug(other.slug);
                                    return `
                                        <a href="${oHref}" data-spa-route="${oHref}" class="block p-3 rounded-md bg-slate-50 dark:bg-[#0d1118] border border-slate-200/70 dark:border-slate-800 hover:border-emerald-500/40 transition-colors space-y-1">
                                            <span class="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">${escapeHtml(other.category)} &middot; ${escapeHtml(other.date)}</span>
                                            <p class="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug">${escapeHtml(other.title)}</p>
                                        </a>
                                    `;
                                }).join('')}
                            </div>
                            <a href="/artikel" data-spa-route="/artikel" class="block text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline pt-1">
                                &larr; Kembali ke semua artikel
                            </a>
                        </div>
                    </aside>
                </div>
            </div>
        `;

        // Bind copy buttons safely
        root.querySelectorAll('.btn-copy-code').forEach(btn => {
            btn.addEventListener('click', () => {
                const pre = btn.closest('.code-block-wrap')?.querySelector('pre');
                if (!pre || !navigator.clipboard) return;
                navigator.clipboard.writeText(pre.textContent || '').then(() => {
                    btn.textContent = 'Tersalin ✓';
                    setTimeout(() => { btn.textContent = 'Salin'; }, 1800);
                }).catch(() => {});
            });
        });

        if (window.lucide) window.lucide.createIcons();
    }

    // =========================================================================
    // SPA View: Project Detail (/projek/<slug>)
    // =========================================================================
    function renderProjectDetailView(slug) {
        const root = document.getElementById('project-detail-root');
        if (!root) return;

        const cleanSlug = sanitizeSlug(slug);
        const p = DATA.projects.find(item => item.id === cleanSlug) || DATA.projects[0];
        if (!p) return;

        setPageMeta(
            p.title + ' — Projek Salman Mustapa, S.Kom.',
            p.desc,
            '/projek/' + p.id
        );

        const liveHref = safeUrl(p.liveUrl);
        const artHref = p.articleSlug ? '/artikel/' + sanitizeSlug(p.articleSlug) : '';
        const heroImg = safeUrl(p.image);
        const overviewParagraphs = String(p.overview || p.desc || '')
            .split(/\n\n+/)
            .map(s => s.trim())
            .filter(Boolean);
        const otherProjects = DATA.projects.filter(item => item.id !== p.id).slice(0, 3);

        root.innerHTML = `
            <div class="space-y-8">
                <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <a href="/" data-spa-route="/" class="hover:text-emerald-400">Beranda</a>
                    <span>/</span>
                    <a href="/projek" data-spa-route="/projek" class="hover:text-emerald-400">Projek</a>
                    <span>/</span>
                    <span class="text-emerald-600 dark:text-emerald-400">${escapeHtml(p.title)}</span>
                </nav>

                <section class="surface-card cover-grid-bg p-6 sm:p-9 space-y-5">
                    <div class="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                        <span class="px-2.5 py-0.5 rounded bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 font-semibold">${escapeHtml(p.badge)}</span>
                        <span class="text-slate-500 dark:text-slate-400">${escapeHtml(p.year)}</span>
                        <span class="text-slate-400">&middot;</span>
                        <span class="text-slate-500 dark:text-slate-400">${escapeHtml(p.role)}</span>
                    </div>

                    <div class="flex items-start gap-4">
                        <div class="w-12 h-12 rounded-md bg-white dark:bg-[#11151d] border border-slate-200 dark:border-slate-700 text-emerald-500 flex items-center justify-center shrink-0">
                            <i data-lucide="${escapeHtml(p.icon)}" class="w-6 h-6"></i>
                        </div>
                        <div class="space-y-2 min-w-0">
                            <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">${escapeHtml(p.title)}</h1>
                            <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">${escapeHtml(p.desc)}</p>
                        </div>
                    </div>

                    <div class="flex flex-wrap gap-2 pt-1">
                        ${p.stackShort.map(s => `<span class="px-2.5 py-1 rounded text-xs font-mono bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">${escapeHtml(s)}</span>`).join('')}
                    </div>
                </section>

                ${heroImg ? `
                    <figure class="surface-card overflow-hidden">
                        <div class="bg-[#0c1018] aspect-[16/9] max-h-[520px] w-full flex items-center justify-center overflow-hidden">
                            <img src="${escapeHtml(heroImg)}" alt="${escapeHtml(p.title)}" class="w-full h-full object-cover">
                        </div>
                        ${p.imageCaption ? `<figcaption class="px-5 py-3 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/80 dark:border-slate-800">${escapeHtml(p.imageCaption)}</figcaption>` : ''}
                    </figure>
                ` : ''}

                <div class="grid lg:grid-cols-12 gap-8 items-start">
                    <div class="lg:col-span-8 space-y-8">
                        <section class="surface-card p-6 sm:p-8 space-y-3.5">
                            <h2 class="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                                <i data-lucide="file-text" class="w-4 h-4"></i>
                                <span>Ringkasan &amp; Latar Belakang</span>
                            </h2>
                            <div class="space-y-3.5 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300">
                                ${overviewParagraphs.map(para => `<p class="prose-justify">${escapeHtml(para)}</p>`).join('')}
                            </div>
                        </section>

                        ${Array.isArray(p.architecture) && p.architecture.length ? `
                            <section class="space-y-3.5">
                                <h2 class="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                                    <i data-lucide="git-merge" class="w-4 h-4"></i>
                                    <span>Alur Arsitektur Sistem</span>
                                </h2>
                                <div class="grid sm:grid-cols-2 gap-3.5">
                                    ${p.architecture.map(node => `
                                        <div class="surface-card p-4 space-y-1.5 border-l-2 border-l-emerald-500/70">
                                            <p class="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">${escapeHtml(node.step)}</p>
                                            <p class="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(node.detail)}</p>
                                        </div>
                                    `).join('')}
                                </div>
                            </section>
                        ` : ''}

                        ${Array.isArray(p.features) && p.features.length ? `
                            <section class="space-y-3.5">
                                <h2 class="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                                    <i data-lucide="layers" class="w-4 h-4"></i>
                                    <span>Fitur &amp; Kapabilitas Lengkap</span>
                                </h2>
                                <div class="grid sm:grid-cols-2 gap-4">
                                    ${p.features.map(feat => `
                                        <div class="surface-card p-5 space-y-2">
                                            <h3 class="font-bold text-sm text-slate-900 dark:text-slate-100 leading-snug">${escapeHtml(feat.title)}</h3>
                                            <p class="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(feat.detail)}</p>
                                        </div>
                                    `).join('')}
                                </div>
                            </section>
                        ` : ''}

                        <section class="space-y-3.5">
                            <h2 class="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                                <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                                <span>Tantangan Teknis &amp; Solusi</span>
                            </h2>
                            <ul class="space-y-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300">
                                ${(p.challenges || []).map(ch => `
                                    <li class="surface-card p-4 flex items-start gap-3">
                                        <span class="w-1.5 h-1.5 rounded-sm bg-emerald-500 mt-2 shrink-0"></span>
                                        <span class="leading-relaxed">${escapeHtml(ch)}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </section>

                        ${p.quickStart ? `
                            <section class="space-y-3">
                                <h2 class="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                                    <i data-lucide="terminal" class="w-4 h-4"></i>
                                    <span>Referensi Instalasi Cepat (Docker / Linux)</span>
                                </h2>
                                <div class="code-block-wrap">
                                    <div class="code-block-header">
                                        <span>bash · quick-start</span>
                                        <button type="button" class="btn-copy-code px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer">Salin</button>
                                    </div>
                                    <pre><code>${escapeHtml(p.quickStart)}</code></pre>
                                </div>
                            </section>
                        ` : ''}
                    </div>

                    <aside class="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
                        <div class="surface-card p-6 space-y-5">
                            ${Array.isArray(p.specs) && p.specs.length ? `
                                <div class="space-y-3">
                                    <p class="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">Spesifikasi Teknis</p>
                                    <dl class="divide-y divide-slate-200/70 dark:divide-slate-800 text-xs">
                                        ${p.specs.map(spec => `
                                            <div class="py-2.5 first:pt-0 last:pb-0">
                                                <dt class="font-mono text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(spec.label)}</dt>
                                                <dd class="font-semibold text-slate-900 dark:text-slate-100 mt-0.5 leading-snug">${escapeHtml(spec.value)}</dd>
                                            </div>
                                        `).join('')}
                                    </dl>
                                </div>
                            ` : `
                                <div>
                                    <p class="text-xs font-mono text-slate-500 dark:text-slate-400">Teknologi Utama</p>
                                    <p class="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1">${escapeHtml(p.tech)}</p>
                                </div>
                                <div>
                                    <p class="text-xs font-mono text-slate-500 dark:text-slate-400">Peran</p>
                                    <p class="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1">${escapeHtml(p.role)}</p>
                                </div>
                            `}

                            ${Array.isArray(p.references) && p.references.length ? `
                                <div class="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
                                    <p class="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">Referensi &amp; Dokumentasi</p>
                                    <ul class="space-y-2 text-xs">
                                        ${p.references.map(ref => {
                                            const rUrl = safeUrl(ref.url);
                                            if (!rUrl) return '';
                                            return ref.internal
                                                ? `<li><a href="${escapeHtml(rUrl)}" data-spa-route="${escapeHtml(rUrl)}" class="text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1.5"><i data-lucide="book-open" class="w-3.5 h-3.5 shrink-0"></i><span>${escapeHtml(ref.label)}</span></a></li>`
                                                : `<li><a href="${escapeHtml(rUrl)}" target="_blank" rel="noopener noreferrer" class="text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1.5"><i data-lucide="external-link" class="w-3.5 h-3.5 shrink-0"></i><span>${escapeHtml(ref.label)}</span></a></li>`;
                                        }).join('')}
                                    </ul>
                                </div>
                            ` : ''}

                            <div class="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2.5">
                                ${liveHref ? `
                                    <a href="${escapeHtml(liveHref)}" target="_blank" rel="noopener noreferrer"
                                        class="btn-primary-cta w-full py-2.5 px-4 text-xs inline-flex items-center justify-center gap-2">
                                        <span>${escapeHtml(p.liveLabel || 'Buka Tautan')}</span>
                                        <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                                    </a>
                                ` : ''}
                                ${artHref ? `
                                    <a href="${artHref}" data-spa-route="${artHref}"
                                        class="btn-secondary-cta w-full py-2.5 px-4 text-xs inline-flex items-center justify-center gap-2">
                                        <i data-lucide="book-open" class="w-3.5 h-3.5 text-emerald-500"></i>
                                        <span>Baca Artikel Bedah Arsitektur</span>
                                    </a>
                                ` : ''}
                                <button type="button" data-open-wa-modal data-wa-context="${escapeHtml('Projek: ' + p.title)}"
                                    class="btn-secondary-cta w-full py-2.5 px-4 text-xs inline-flex items-center justify-center gap-2 cursor-pointer">
                                    <span class="text-[#25D366] inline-flex">${WA_ICON_SVG}</span>
                                    <span>Diskusikan Proyek Serupa (WA)</span>
                                </button>
                                <a href="/projek" data-spa-route="/projek"
                                    class="block text-center text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-emerald-400 pt-1">
                                    &larr; Kembali ke semua projek
                                </a>
                            </div>
                        </div>

                        <div class="surface-card p-5 space-y-3">
                            <p class="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">Projek Lainnya</p>
                            <div class="space-y-2.5">
                                ${otherProjects.map(op => {
                                    const oHref = '/projek/' + sanitizeSlug(op.id);
                                    return `
                                        <a href="${oHref}" data-spa-route="${oHref}" class="block p-3 rounded-md bg-slate-50 dark:bg-[#0d1118] border border-slate-200/70 dark:border-slate-800 hover:border-emerald-500/40 transition-colors space-y-1">
                                            <span class="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">${escapeHtml(op.badge)} &middot; ${escapeHtml(op.year)}</span>
                                            <p class="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug">${escapeHtml(op.title)}</p>
                                        </a>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        `;

        root.querySelectorAll('.btn-copy-code').forEach(btn => {
            btn.addEventListener('click', () => {
                const pre = btn.closest('.code-block-wrap')?.querySelector('pre');
                if (!pre || !navigator.clipboard) return;
                navigator.clipboard.writeText(pre.textContent || '').then(() => {
                    btn.textContent = 'Tersalin ✓';
                    setTimeout(() => { btn.textContent = 'Salin'; }, 1800);
                }).catch(() => {});
            });
        });

        if (window.lucide) window.lucide.createIcons();
    }

    // =========================================================================
    // True SPA Router (Clean History API Paths & Persistent Navbar)
    // =========================================================================
    function showView(viewId) {
        document.querySelectorAll('.spa-view').forEach(v => {
            v.classList.toggle('hidden', v.id !== viewId);
        });
    }

    function navigateTo(rawPath, options) {
        const opts = Object.assign({ push: true }, options);
        const path = (String(rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/').toLowerCase();

        // Normalize legacy /index.html to /
        const cleanPath = (path === '/index.html') ? '/' : path;

        if (opts.push && window.location.pathname !== cleanPath) {
            try {
                history.pushState({ path: cleanPath }, '', cleanPath);
            } catch (_) {
                // Ignore if opened via file://
            }
        }

        const sectionRoutes = {
            '/profil': 'profil',
            '/keahlian': 'keahlian',
            '/projek': 'projek',
            '/kontak': 'kontak'
        };

        if (cleanPath === '/' || sectionRoutes[cleanPath]) {
            activeViewName = 'home';
            showView('view-home');
            setPageMeta(
                'Salman Mustapa, S.Kom. — L1 Security Engineer, Linux, Network & Full-Stack Laravel',
                'Situs resmi Salman Mustapa, S.Kom. — L1 Security Engineer di PT Dikstra Cipta Solusi (tools XDR SentinelOne & CrowdStrike), terbiasa di Linux, jaringan MikroTik & Cisco, pengembangan full-stack Laravel, dan Founder PT SAMRIFA STUDIO TEKNOLOGI (samrifa.com).',
                cleanPath
            );

            if (sectionRoutes[cleanPath]) {
                const targetEl = document.getElementById(sectionRoutes[cleanPath]);
                setNavActive(sectionRoutes[cleanPath]);
                if (targetEl) {
                    requestAnimationFrame(() => {
                        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    });
                }
            } else {
                setNavActive('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            setTimeout(initRevealObserver, 120);
            return;
        }

        if (cleanPath === '/artikel') {
            activeViewName = 'blog-list';
            showView('view-blog-list');
            setNavActive('artikel');
            setPageMeta(
                'Blog & Catatan Teknikal — Salman Mustapa, S.Kom.',
                'Artikel teknikal dan bedah repositori nyata: Guardian SOC, RumahCam, RumahTV Anti-SSRF, EMQX MQTT, dan SentinelOne XDR.',
                '/artikel'
            );
            renderBlogListView();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        if (cleanPath.startsWith('/artikel/')) {
            const slug = sanitizeSlug(cleanPath.slice('/artikel/'.length));
            activeViewName = 'blog-detail';
            showView('view-blog-detail');
            setNavActive('artikel');
            renderBlogDetailView(slug);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        if (cleanPath.startsWith('/projek/')) {
            const slug = sanitizeSlug(cleanPath.slice('/projek/'.length));
            activeViewName = 'project-detail';
            showView('view-project-detail');
            setNavActive('projek');
            renderProjectDetailView(slug);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        // Fallback to home cleanly
        navigateTo('/', { push: false });
    }

    function initSpaLinks() {
        document.addEventListener('click', (event) => {
            const link = event.target.closest('a[data-spa-route]');
            if (!link) return;
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

            const route = link.getAttribute('data-spa-route');
            if (!route || !route.startsWith('/')) return;

            event.preventDefault();
            navigateTo(route, { push: true });
        });

        window.addEventListener('popstate', () => {
            navigateTo(window.location.pathname || '/', { push: false });
        });
    }

    // =========================================================================
    // Live GitHub Stats
    // =========================================================================
    async function fetchGitHubStats() {
        try {
            const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
            if (userRes.ok) {
                const user = await userRes.json();
                const repoCount = Number(user.public_repos) || 30;
                const elRepos = document.getElementById('github-repos');
                const elHeroRepos = document.getElementById('hero-github-repos');
                const elCardRepos = document.getElementById('card-github-repos');
                if (elRepos) elRepos.textContent = String(repoCount);
                if (elHeroRepos) elHeroRepos.textContent = String(repoCount);
                if (elCardRepos) elCardRepos.textContent = String(repoCount);
            }

            const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`);
            if (reposRes.ok) {
                const repos = await reposRes.json();
                const stars = repos.reduce((sum, r) => sum + (Number(r.stargazers_count) || 0), 0);
                const elStars = document.getElementById('github-stars');
                if (elStars) elStars.textContent = String(stars);
            }
        } catch (_) {}

        try {
            const contribRes = await fetch(`https://github-contributions-api.deno.dev/${GITHUB_USERNAME}.json`);
            if (contribRes.ok) {
                const data = await contribRes.json();
                const elContrib = document.getElementById('github-total-contributions');
                if (data.totalContributions && elContrib) {
                    elContrib.textContent = Number(data.totalContributions).toLocaleString('id-ID');
                }
            }
        } catch (_) {}
    }

    // =========================================================================
    // Validated WhatsApp + DB + Leads CRM Inquiry Form
    // =========================================================================
    function initInquiryForm() {
        const form = document.getElementById('portfolio-inquiry-form');
        const phoneInput = document.getElementById('req-phone');
        const phoneHint = document.getElementById('phone-validation-hint');
        const feedback = document.getElementById('form-feedback');
        const submitBtn = document.getElementById('btn-submit-inquiry');
        const submitLabel = document.getElementById('btn-submit-label');
        const directWaBtn = document.getElementById('btn-direct-wa');
        const emailBtn = document.getElementById('btn-send-email');

        if (!form) return;

        // Live WhatsApp number validation indicator
        if (phoneInput && phoneHint) {
            phoneInput.addEventListener('input', () => {
                const val = phoneInput.value.trim();
                phoneInput.classList.remove('is-valid', 'is-invalid');
                if (!val) {
                    phoneHint.textContent = 'Format: 08xx atau +628xx (10–15 digit)';
                    phoneHint.className = 'text-[11px] mt-1 text-slate-400';
                    return;
                }
                const check = normalizeAndValidatePhone(val);
                if (check.valid) {
                    phoneInput.classList.add('is-valid');
                    phoneHint.textContent = '✓ Nomor WhatsApp valid (+' + check.normalized + ')';
                    phoneHint.className = 'text-[11px] mt-1 text-emerald-500 font-medium';
                } else {
                    phoneInput.classList.add('is-invalid');
                    phoneHint.textContent = check.reason;
                    phoneHint.className = 'text-[11px] mt-1 text-red-400 font-medium';
                }
            });
        }

        function showFeedback(type, html) {
            if (!feedback) return;
            feedback.classList.remove('hidden',
                'bg-emerald-500/10', 'border-emerald-500/30', 'text-emerald-700', 'dark:text-emerald-300',
                'bg-red-500/10', 'border-red-500/30', 'text-red-700', 'dark:text-red-300',
                'bg-amber-500/10', 'border-amber-500/30', 'text-amber-700', 'dark:text-amber-300'
            );
            feedback.classList.add('border');
            if (type === 'success') {
                feedback.classList.add('bg-emerald-500/10', 'border-emerald-500/30', 'text-emerald-700', 'dark:text-emerald-300');
            } else if (type === 'warning') {
                feedback.classList.add('bg-amber-500/10', 'border-amber-500/30', 'text-amber-700', 'dark:text-amber-300');
            } else {
                feedback.classList.add('bg-red-500/10', 'border-red-500/30', 'text-red-700', 'dark:text-red-300');
            }
            feedback.innerHTML = html;
        }

        function collectPayload() {
            return {
                name: (document.getElementById('req-name')?.value || '').trim(),
                phone: (document.getElementById('req-phone')?.value || '').trim(),
                company: (document.getElementById('req-company')?.value || '').trim(),
                email: (document.getElementById('req-email')?.value || '').trim(),
                category: (document.getElementById('req-category')?.value || '').trim(),
                message: (document.getElementById('req-desc')?.value || '').trim(),
                website_hp: (document.getElementById('req-website-hp')?.value || '').trim(),
            };
        }

        function buildDirectWaUrl(payload) {
            const companyText = payload.company ? ` (${payload.company})` : '';
            const who = payload.name ? `saya ${payload.name}${companyText}` : 'saya pengunjung portofolio Anda';
            const text = `Halo Mas Salman, ${who}. Saya melihat salman-mustapa.my.id terkait ${payload.category || 'diskusi'}.\n\n`
                + (payload.message ? `Pesan saya:\n${payload.message}` : 'Saya ingin berdiskusi lebih lanjut.');
            return `https://wa.me/${PERSONAL_WA_NUMBER}?text=${encodeURIComponent(text)}`;
        }

        function buildSamrifaWaUrl(payload) {
            const companyText = payload.company ? ` (${payload.company})` : '';
            const who = payload.name ? `saya ${payload.name}${companyText}` : 'saya pengunjung portofolio Mas Salman';
            const text = `Halo Tim SAMRIFA / Mas Salman, ${who}. Saya baru mengajukan proyek lewat salman-mustapa.my.id soal ${payload.category || 'pengajuan proyek'}.\n\n`
                + (payload.message ? `Kebutuhan saya:\n${payload.message}` : 'Saya ingin berdiskusi lebih lanjut.');
            return `https://wa.me/${SAMRIFA_WA_NUMBER}?text=${encodeURIComponent(text)}`;
        }

        if (directWaBtn) {
            directWaBtn.addEventListener('click', () => {
                const payload = collectPayload();
                window.open(buildDirectWaUrl(payload), '_blank', 'noopener,noreferrer');
            });
        }

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const payload = collectPayload();

            if (payload.name.length < 2) {
                showFeedback('error', 'Mohon isi nama lengkap Anda terlebih dahulu.');
                document.getElementById('req-name')?.focus();
                return;
            }

            const phoneCheck = normalizeAndValidatePhone(payload.phone);
            if (!phoneCheck.valid) {
                showFeedback('error', escapeHtml(phoneCheck.reason));
                phoneInput?.focus();
                return;
            }
            payload.phone = phoneCheck.normalized;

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
                    showFeedback('error', escapeHtml(data.message || 'Gagal memproses permintaan. Periksa data Anda.'));
                    return;
                }

                const waUrl = safeUrl(data.fallback_wa_url) || buildSamrifaWaUrl(payload);

                if (data.whatsapp_sent) {
                    showFeedback('success', `
                        <p class="font-semibold">Tersimpan di database! Pesan AI dari SAMRIFA (+62 852-9911-6574) sudah dikirim ke WhatsApp +${escapeHtml(phoneCheck.normalized)}.</p>
                        <p class="text-xs mt-1 opacity-90">Cek WhatsApp Anda untuk lanjut obrolan proyek, atau buka langsung lewat tombol di bawah:</p>
                        <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer"
                           class="inline-flex items-center gap-1.5 mt-2.5 px-3.5 py-2 rounded-md bg-[#25D366] text-white text-xs font-bold hover:bg-[#1fb857]">
                           Buka Chat WhatsApp SAMRIFA &rarr;
                        </a>
                    `);
                } else {
                    showFeedback('warning', `
                        <p class="font-semibold">Pengajuan proyek Anda sudah tersimpan rapi di database SAMRIFA Group.</p>
                        <p class="text-xs mt-1 opacity-90">Klik tombol di bawah untuk langsung lanjut chat di WhatsApp SAMRIFA (+62 852-9911-6574) agar AI langsung merespons:</p>
                        <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer"
                           class="inline-flex items-center gap-1.5 mt-2.5 px-3.5 py-2 rounded-md bg-[#25D366] text-white text-xs font-bold hover:bg-[#1fb857]">
                           Lanjut ke WhatsApp SAMRIFA &rarr;
                        </a>
                    `);
                }

                form.reset();
                if (phoneInput) phoneInput.classList.remove('is-valid', 'is-invalid');
                if (phoneHint) {
                    phoneHint.textContent = 'Format: 08xx atau +628xx (10–15 digit)';
                    phoneHint.className = 'text-[11px] mt-1 text-slate-400';
                }
            } catch (_) {
                const waUrl = buildSamrifaWaUrl(payload);
                showFeedback('warning', `
                    <p class="font-semibold">Koneksi sedang sibuk, langsung lanjut lewat WhatsApp SAMRIFA (+62 852-9911-6574) saja ya:</p>
                    <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer"
                       class="inline-flex items-center gap-1.5 mt-2 px-3.5 py-2 rounded-md bg-[#25D366] text-white text-xs font-bold hover:bg-[#1fb857]">
                       Buka WhatsApp SAMRIFA &rarr;
                    </a>
                `);
            } finally {
                if (submitBtn) submitBtn.disabled = false;
                if (submitLabel) submitLabel.textContent = 'Kirim Pengajuan Proyek';
            }
        });

        if (emailBtn) {
            emailBtn.addEventListener('click', () => {
                const payload = collectPayload();
                const subject = encodeURIComponent(`[salman-mustapa.my.id] ${payload.category || 'Diskusi Proyek'} - ${payload.name || 'Pengunjung'}`);
                const body = encodeURIComponent(`Halo Mas Salman,\n\nNama: ${payload.name || '-'}\nWhatsApp: ${payload.phone || '-'}\nTopik: ${payload.category || '-'}\n\nKebutuhan:\n${payload.message || '-'}\n\nTerima kasih.`);
                window.location.href = `mailto:id.salmanmustapa@gmail.com?subject=${subject}&body=${body}`;
            });
        }
    }

    // =========================================================================
    // Interactive WhatsApp FAB Modal (Chooser: Redirect WA OR Live AI Chat)
    // =========================================================================
    function initWhatsAppModal() {
        const fabBtn = document.getElementById('wa-fab-btn');
        const fabIconOpen = document.getElementById('wa-fab-icon-open');
        const fabIconClose = document.getElementById('wa-fab-icon-close');
        const modal = document.getElementById('wa-chat-modal');
        const backdrop = document.getElementById('wa-modal-backdrop');
        const closeBtn = document.getElementById('wa-modal-close');
        const backBtn = document.getElementById('wa-modal-back');
        const headerRedirect = document.getElementById('wa-header-redirect');
        const chooserView = document.getElementById('wa-mode-chooser');
        const aiView = document.getElementById('wa-mode-ai');
        const chooseAiBtn = document.getElementById('wa-choose-ai');
        const chooseRedirectLink = document.getElementById('wa-choose-redirect');
        const messagesEl = document.getElementById('wa-chat-messages');
        const typingEl = document.getElementById('wa-chat-typing');
        const chatForm = document.getElementById('wa-chat-form');
        const chatInput = document.getElementById('wa-chat-input');
        const chatSendBtn = document.getElementById('wa-chat-send');
        const subtitleEl = document.getElementById('wa-modal-subtitle');
        const syncToggleBtn = document.getElementById('wa-toggle-sync-box');
        const syncForm = document.getElementById('wa-sync-form');
        const syncName = document.getElementById('wa-sync-name');
        const syncPhone = document.getElementById('wa-sync-phone');
        const syncStatus = document.getElementById('wa-sync-status');
        const syncSubmit = document.getElementById('wa-sync-submit');

        if (!fabBtn || !modal) return;

        const STORAGE_KEY = 'salman_wa_ai_chat_v1';
        let isOpen = false;
        let currentMode = 'chooser';
        let currentContext = '';
        let isSending = false;
        let chatHistory = [];

        try {
            const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]');
            if (Array.isArray(saved)) {
                chatHistory = saved
                    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
                    .slice(-12);
            }
        } catch (_) {
            chatHistory = [];
        }

        function saveHistory() {
            try {
                sessionStorage.setItem(STORAGE_KEY, JSON.stringify(chatHistory.slice(-12)));
            } catch (_) {}
        }

        function buildPersonalModalWaHref() {
            const lastUser = [...chatHistory].reverse().find(m => m.role === 'user');
            const topicText = lastUser
                ? lastUser.content.slice(0, 220)
                : (currentContext ? `saya sedang melihat bagian "${currentContext}" dan ingin berdiskusi.` : 'saya ingin berdiskusi lebih lanjut.');
            const msg = `Halo Mas Salman, saya melihat portofolio di salman-mustapa.my.id — ${topicText}`;
            return `https://wa.me/${PERSONAL_WA_NUMBER}?text=${encodeURIComponent(msg)}`;
        }

        function updateRedirectLinks() {
            const personalHref = buildPersonalModalWaHref();
            if (chooseRedirectLink) chooseRedirectLink.setAttribute('href', personalHref);
            if (headerRedirect) headerRedirect.setAttribute('href', personalHref);
        }

        function formatMessageHtml(text) {
            return escapeHtml(text).replace(/\n/g, '<br>');
        }

        function renderChatMessages() {
            if (!messagesEl) return;

            const greeting = {
                role: 'assistant',
                content: 'Halo! Saya asisten AI di portofolio Mas Salman (terhubung ke SAMRIFA Group). Boleh ceritakan kebutuhan proyek Anda — web full-stack Laravel, server Linux, jaringan MikroTik/Cisco, atau keamanan endpoint — nanti kalau sudah siap bisa langsung simpan nomor WA supaya balasan otomatis masuk dari nomor SAMRIFA (...6574).'
            };

            const list = [greeting, ...chatHistory];
            messagesEl.innerHTML = list.map((msg) => {
                const isUser = msg.role === 'user';
                return `
                    <div class="flex ${isUser ? 'justify-end' : 'justify-start'}">
                        <div class="max-w-[86%] rounded-lg px-3 py-2 text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                            isUser
                                ? 'bg-[#075E54] dark:bg-emerald-700 text-white rounded-br-none'
                                : 'bg-white dark:bg-[#171c26] text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-800 rounded-bl-none'
                        }">
                            ${formatMessageHtml(msg.content)}
                        </div>
                    </div>
                `;
            }).join('');

            messagesEl.scrollTop = messagesEl.scrollHeight;
            updateRedirectLinks();
        }

        function setMode(mode) {
            currentMode = mode;
            const isAi = mode === 'ai';
            if (chooserView) chooserView.classList.toggle('hidden', isAi);
            if (aiView) aiView.classList.toggle('hidden', !isAi);
            if (backBtn) {
                backBtn.classList.toggle('hidden', !isAi);
                backBtn.classList.toggle('flex', isAi);
            }
            if (headerRedirect) {
                headerRedirect.classList.toggle('hidden', !isAi);
                headerRedirect.classList.toggle('inline-flex', isAi);
            }
            if (subtitleEl) {
                subtitleEl.textContent = isAi
                    ? 'Live Chat AI · Terhubung ke SAMRIFA'
                    : 'AI & Tim SAMRIFA Siap Merespons';
            }
            if (isAi) {
                renderChatMessages();
                setTimeout(() => chatInput?.focus(), 80);
            }
            updateRedirectLinks();
            if (window.lucide) window.lucide.createIcons();
        }

        function openModal(options) {
            const opts = Object.assign({ mode: 'chooser', context: '' }, options);
            if (opts.context) currentContext = String(opts.context).slice(0, 160);
            isOpen = true;
            modal.classList.add('is-open');
            backdrop?.classList.remove('hidden');
            fabBtn.setAttribute('aria-expanded', 'true');
            fabIconOpen?.classList.add('hidden');
            fabIconClose?.classList.remove('hidden');
            setMode(opts.mode);
        }

        function closeModal() {
            isOpen = false;
            modal.classList.remove('is-open');
            backdrop?.classList.add('hidden');
            fabBtn.setAttribute('aria-expanded', 'false');
            fabIconOpen?.classList.remove('hidden');
            fabIconClose?.classList.add('hidden');
        }

        async function sendAiMessage(text) {
            const clean = String(text || '').trim();
            if (!clean || isSending) return;

            isSending = true;
            chatHistory.push({ role: 'user', content: clean.slice(0, 1000) });
            saveHistory();
            renderChatMessages();

            if (chatInput) {
                chatInput.value = '';
                chatInput.style.height = 'auto';
            }
            if (chatSendBtn) chatSendBtn.disabled = true;
            typingEl?.classList.remove('hidden');
            if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;

            try {
                const res = await fetch(PORTFOLIO_CHAT_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    },
                    body: JSON.stringify({
                        messages: chatHistory.slice(-10),
                        context: currentContext || document.title,
                    }),
                });
                const data = await res.json().catch(() => ({}));
                const reply = (data && typeof data.reply === 'string' && data.reply.trim())
                    ? data.reply.trim()
                    : 'Pesan Anda sudah saya terima! Untuk diskusi lebih cepat soal teknis dan estimasi, boleh klik ikon WhatsApp hijau di pojok kanan atas jendela ini ya.';
                chatHistory.push({ role: 'assistant', content: reply });
                saveHistory();
            } catch (_) {
                chatHistory.push({
                    role: 'assistant',
                    content: 'Koneksi chat sedang agak sibuk sebentar. Anda bisa klik ikon WhatsApp hijau di atas untuk direct ke WA pribadi Mas Salman (+62 821-5448-8769) atau kirim lewat form Pengajuan Proyek SAMRIFA ya.'
                });
                saveHistory();
            } finally {
                isSending = false;
                typingEl?.classList.add('hidden');
                if (chatSendBtn) chatSendBtn.disabled = false;
                renderChatMessages();
                chatInput?.focus();
            }
        }

        // Toggle FAB
        fabBtn.addEventListener('click', () => {
            if (isOpen) {
                closeModal();
            } else {
                openModal({ mode: 'chooser' });
            }
        });

        closeBtn?.addEventListener('click', closeModal);
        backdrop?.addEventListener('click', closeModal);
        backBtn?.addEventListener('click', () => setMode('chooser'));
        chooseAiBtn?.addEventListener('click', () => setMode('ai'));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isOpen) closeModal();
        });

        // Delegate clicks on ANY [data-open-wa-modal] trigger across all SPA views
        document.addEventListener('click', (event) => {
            const trigger = event.target.closest('[data-open-wa-modal]');
            if (!trigger) return;
            event.preventDefault();
            const ctx = trigger.getAttribute('data-wa-context') || '';
            openModal({ mode: 'chooser', context: ctx });
        });

        // Quick topic chips jump straight into AI Chat
        modal.querySelectorAll('[data-wa-quick]').forEach((chip) => {
            chip.addEventListener('click', () => {
                const prompt = chip.getAttribute('data-wa-quick') || '';
                setMode('ai');
                if (prompt) sendAiMessage(prompt);
            });
        });

        // Composer submit & Enter-to-send
        chatForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            sendAiMessage(chatInput?.value || '');
        });

        chatInput?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendAiMessage(chatInput.value);
            }
        });

        chatInput?.addEventListener('input', () => {
            chatInput.style.height = 'auto';
            chatInput.style.height = Math.min(chatInput.scrollHeight, 96) + 'px';
        });

        // Optional Save & Sync Conversation to WhatsApp + Leads CRM
        syncToggleBtn?.addEventListener('click', () => {
            syncForm?.classList.toggle('hidden');
            if (syncForm && !syncForm.classList.contains('hidden')) {
                syncName?.focus();
            }
        });

        syncForm?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const nameVal = (syncName?.value || '').trim();
            const phoneCheck = normalizeAndValidatePhone(syncPhone?.value || '');

            if (nameVal.length < 2) {
                if (syncStatus) syncStatus.textContent = 'Isi nama Anda minimal 2 huruf.';
                syncName?.focus();
                return;
            }
            if (!phoneCheck.valid) {
                if (syncStatus) syncStatus.textContent = phoneCheck.reason;
                syncPhone?.focus();
                return;
            }

            const userSummary = chatHistory
                .filter(m => m.role === 'user')
                .map(m => m.content)
                .join(' | ')
                .slice(0, 1200) || ('Ingin diskusi proyek dari ' + (currentContext || 'Live Chat Portofolio'));

            if (syncSubmit) syncSubmit.disabled = true;
            if (syncStatus) syncStatus.textContent = 'Menyimpan & mengirim ke WhatsApp...';

            try {
                const res = await fetch(PORTFOLIO_API_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    },
                    body: JSON.stringify({
                        name: nameVal,
                        phone: phoneCheck.normalized,
                        category: 'Live Chat Portofolio & Diskusi Proyek',
                        message: userSummary.length >= 8 ? userSummary : 'Halo, saya ingin lanjut diskusi dari Live Chat salman-mustapa.my.id.',
                    }),
                });
                const data = await res.json().catch(() => ({}));
                if (res.ok && data.ok) {
                    if (syncStatus) {
                        syncStatus.textContent = data.whatsapp_sent
                            ? '✓ Tersimpan di DB & pesan AI (...6574) terkirim ke WA +' + phoneCheck.normalized + '!'
                            : '✓ Tersimpan di DB & Leads! Klik ikon WA di atas untuk lanjut.';
                    }
                    syncForm.reset();
                } else {
                    if (syncStatus) syncStatus.textContent = data.message || 'Gagal menyambungkan WA.';
                }
            } catch (_) {
                if (syncStatus) syncStatus.textContent = 'Koneksi sibuk, klik ikon WA hijau di atas ya.';
            } finally {
                if (syncSubmit) syncSubmit.disabled = false;
            }
        });
    }

    // =========================================================================
    // Boot Application
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
        initThemeToggle();
        initScrollFeatures();
        initSpaLinks();

        renderSkills();
        renderEducationAndCerts();
        renderExperience(false);
        renderProjects('all');
        renderHomeArticlesPreview();
        initInquiryForm();
        initWhatsAppModal();
        fetchGitHubStats();

        // Project tabs
        const projectTabs = document.querySelectorAll('.project-tab');
        projectTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                projectTabs.forEach(t => t.classList.remove('is-active'));
                tab.classList.add('is-active');
                renderProjects(tab.dataset.category || 'all');
            });
        });

        // Show more experience
        const moreBtn = document.getElementById('btn-more-experience');
        if (moreBtn) {
            moreBtn.addEventListener('click', () => {
                renderExperience(true);
                if (window.lucide) window.lucide.createIcons();
            });
        }

        // Blog search input
        const blogSearch = document.getElementById('blog-search');
        if (blogSearch) {
            blogSearch.addEventListener('input', () => {
                blogSearchQuery = blogSearch.value || '';
                renderBlogListView();
            });
        }

        // Resolve initial route cleanly
        navigateTo(window.location.pathname || '/', { push: false });

        if (window.lucide) window.lucide.createIcons();
    });
})();
