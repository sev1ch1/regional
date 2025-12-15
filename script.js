document.addEventListener('DOMContentLoaded', () => {
    const headerTop = document.getElementById('headerTop');
    const mainNav = document.getElementById('mainNav');
    const navToggle = document.getElementById('navToggle');
    const megaMenu = document.getElementById('megaMenu');
    const navLinks = document.querySelectorAll('nav a[href^="#"], .main-nav a[href^="#"]');
    let lastScrollY = 0;
    
    // ????????? ????? ????????? ????????? ? ???????
    const navItems = document.querySelectorAll('.main-nav .nav-item');
    navItems.forEach(item => {
        const subMenu = item.querySelector('.sub-menu');
        if (subMenu) {
            item.classList.add('has-submenu');
        }
    });

    function handleScroll() {
        const currentScrollY = window.scrollY;
        
        if (headerTop) {
            if (currentScrollY > 50) {
                headerTop.classList.add('hidden');
            } else {
                headerTop.classList.remove('hidden');
            }
        }
        
        lastScrollY = currentScrollY;
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    if (navToggle && megaMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            mainNav?.classList.toggle('open');
            megaMenu.classList.toggle('active');
        });
        
        // Закрываем меню при клике вне его
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !megaMenu.contains(e.target)) {
                navToggle.classList.remove('active');
                mainNav?.classList.remove('open');
                megaMenu.classList.remove('active');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    event.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                    mainNav?.classList.remove('open');
                }
            }
        });
    });

    function bindForm(selector, successText) {
        const form = document.querySelector(selector);
        if (!form) return;
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const formData = new FormData(form);
            const name = formData.get('name') || formData.get('fio') || '??????';
            window.showModal?.({
                title: successText,
                message: `${name}, ???? ?????? ?????????. ?? ???????? ? ??????? ?????.`
            });
            form.reset();
        });
    }

    bindForm('#contactForm', '????????? ??????????');
    bindForm('#signupForm', '?????? ????????????????');

    // ????????? ?????????????
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // ?????????? ???????????
    const directionTabs = document.querySelectorAll('.direction-tab');
    const filteredDirectionsGrid = document.getElementById('filteredDirections');
    
    if (directionTabs.length && filteredDirectionsGrid) {
        directionTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                directionTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                const category = tab.dataset.category;
                const cards = filteredDirectionsGrid.querySelectorAll('.direction-card');
                
                if (category === 'all') {
                    cards.forEach(card => {
                        card.style.display = '';
                        card.style.opacity = '1';
                    });
                } else {
                    cards.forEach(card => {
                        const categories = card.dataset.categories || '';
                        if (categories.includes(category)) {
                            card.style.display = '';
                            card.style.opacity = '1';
                        } else {
                            card.style.display = 'none';
                            card.style.opacity = '0';
                        }
                    });
                }
            });
        });
    }

    // Каталог программ: вкладки категорий
    const catalogTabs = document.querySelectorAll('.catalog-filters .direction-tab');
    const catalogGrid = document.querySelector('.catalog-grid');

    if (catalogTabs.length && catalogGrid) {
        catalogTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                catalogTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentCategory = tab.dataset.category || 'all';
                renderPrograms();
            });
        });
    }

    // ???????? ????????? + ?????? ?????? ????????
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    const priceSlider = document.getElementById('priceSlider');
    const resetFilters = document.getElementById('resetFilters');
    const sidebarSelects = document.querySelectorAll('.catalog-sidebar select');
    const sidebarChecks = document.querySelectorAll('.catalog-sidebar input[type="checkbox"]');
    const filterCenter = document.getElementById('filterCenter');
    const filterCompetence = document.getElementById('filterCompetence');
    const filterPeriod = document.getElementById('filterPeriod');
    const filterOrganizer = document.getElementById('filterOrganizer');
    const filterCity = document.getElementById('filterCity');
    const filterProject = document.getElementById('filterProject');
    const formRemote = document.getElementById('formRemote');
    const formFulltime = document.getElementById('formFulltime');
    const formMixed = document.getElementById('formMixed');
    const dotFull = document.getElementById('dotFull');
    const dotPartial = document.getElementById('dotPartial');
    const ovzCheck = document.getElementById('ovz');

    if (priceMin && priceMax && priceSlider) {
        const clampPrice = (val) => Math.max(0, Math.min(500000, Number(val) || 0));
        const syncSlider = () => {
            const minVal = clampPrice(priceMin.value);
            const maxVal = clampPrice(priceMax.value);
            priceMin.value = minVal;
            priceMax.value = Math.max(minVal, maxVal);
            priceSlider.min = 0;
            priceSlider.max = 500000;
            priceSlider.value = priceMax.value;
        };
        priceMin.addEventListener('input', () => { syncSlider(); renderPrograms(); });
        priceMax.addEventListener('input', () => { syncSlider(); renderPrograms(); });
        priceSlider.addEventListener('input', () => {
            priceMax.value = priceSlider.value;
            renderPrograms();
        });
        syncSlider();
    }

    if (resetFilters) {
        resetFilters.addEventListener('click', () => {
            catalogTabs.forEach(t => t.classList.remove('active'));
            catalogTabs[0]?.classList.add('active');
            currentCategory = 'all';
            if (catalogGrid) {
                catalogGrid.querySelectorAll('.program-card').forEach(card => card.style.display = '');
            }
            priceMin && (priceMin.value = 0);
            priceMax && (priceMax.value = 500000);
            if (priceSlider) {
                priceSlider.min = 0;
                priceSlider.max = 500000;
                priceSlider.value = 500000;
            }
            sidebarSelects.forEach(sel => sel.selectedIndex = 0);
            sidebarChecks.forEach(ch => ch.checked = false);
            currentPage = 1;
            renderPrograms();
        });
    }

    // ????????? ?????? ????????
    const programListEl = document.getElementById('programList');
    const programCountEl = document.getElementById('programCount');
    const paginationEl = document.getElementById('pagination');
    const sortButtons = document.querySelectorAll('.sort-btn');
    const pageSizeButtons = [10, 20, 50];
    let currentCategory = 'all';
    let currentSort = 'date';
    let currentPage = 1;
    let pageSize = 10;

    const basePrograms = [
        {
            title: 'Профессиональные пробы',
            desc: 'Попробуйте себя в профессиях, посетите мастерские и выберите направление.',
            hours: 144,
            format: 'Очная',
            tag: 'Школьникам',
            label: 'Очная',
            categories: 'school',
            date: '2024-04-01',
            cost: 12000,
            center: 'ЦОПП',
            competence: 'IT',
            period: 'Весь год',
            organizer: 'ЦТРТЛТ',
            city: 'Самарская обл.',
            project: 'Основные',
            form: 'Очная',
            dot: 'none',
            ovz: true
        },
        {
            title: 'Дуальное обучение',
            desc: 'Практика на предприятии параллельно учебе. Наставники и индивидуальные траектории.',
            hours: 504,
            format: 'Очная',
            tag: 'Студентам',
            label: 'С применением ДОТ',
            categories: 'student',
            date: '2024-03-15',
            cost: 45000,
            center: 'ЦОПП',
            competence: 'IT',
            period: 'Весна',
            organizer: 'Партнеры',
            city: 'Самара',
            project: 'Основные',
            form: 'Очная',
            dot: 'partial',
            ovz: false
        },
        {
            title: 'Наставничество',
            desc: 'Программы адаптации, обучение наставников, поддержка корпоративных курсов.',
            hours: 16,
            format: 'Очная / онлайн',
            tag: 'Работодателям',
            label: 'Индивидуально',
            categories: 'employer,adult',
            date: '2024-02-20',
            cost: 8000,
            center: 'Партнерские',
            competence: 'Педагогика',
            period: 'Осень',
            organizer: 'Партнеры',
            city: 'Тольятти',
            project: 'Социальные',
            form: 'Очно-заочная',
            dot: 'partial',
            ovz: false
        },
        {
            title: 'Повышение квалификации',
            desc: 'Программы для преподавателей и мастеров, обновление методик и оборудования.',
            hours: 72,
            format: 'Очная / дистанционно',
            tag: 'Колледжам',
            label: 'Аудиторная',
            categories: 'org,adult',
            date: '2024-01-10',
            cost: 60000,
            center: 'ЦОПП',
            competence: 'Педагогика',
            period: 'Весь год',
            organizer: 'ЦТРТЛТ',
            city: 'Самарская обл.',
            project: 'Основные',
            form: 'Очно-заочная',
            dot: 'full',
            ovz: true
        },
        {
            title: 'Организация профмероприятий',
            desc: 'Дополнительная программа для педагогов по профориентации.',
            hours: 40,
            format: 'Очная',
            tag: 'Взрослым',
            label: 'С применением ДОТ',
            categories: 'adult',
            date: '2024-04-10',
            cost: 30000,
            center: 'ЦОПП',
            competence: 'Педагогика',
            period: 'Осень',
            organizer: 'ЦТРТЛТ',
            city: 'Самарская обл.',
            project: 'Социальные',
            form: 'Очная',
            dot: 'partial',
            ovz: false
        },
        {
            title: 'Цифровые навыки',
            desc: 'Базовые цифровые компетенции для разных возрастов.',
            hours: 24,
            format: 'Онлайн',
            tag: 'Школьникам',
            label: 'Онлайн',
            categories: 'school',
            date: '2024-02-05',
            cost: 5000,
            center: 'Партнерские',
            competence: 'IT',
            period: 'Весна',
            organizer: 'Партнеры',
            city: 'Тольятти',
            project: 'Основные',
            form: 'Заочная',
            dot: 'full',
            ovz: true
        },
        {
            title: 'Партнерские стажировки',
            desc: 'Стажировки у работодателей Самарской области.',
            hours: 120,
            format: 'Очная',
            tag: 'Работодателям',
            label: 'Очная',
            categories: 'employer',
            date: '2024-03-30',
            cost: 90000,
            center: 'Партнерские',
            competence: 'IT',
            period: 'Осень',
            organizer: 'Партнеры',
            city: 'Самара',
            project: 'Социальные',
            form: 'Очная',
            dot: 'none',
            ovz: false
        },
        {
            title: 'Педагог будущего',
            desc: 'Обновление методик и инструментов обучения.',
            hours: 90,
            format: 'Очная / дистанционно',
            tag: 'Колледжам',
            label: 'Дистанционно',
            categories: 'org',
            date: '2024-03-01',
            cost: 70000,
            center: 'ЦОПП',
            competence: 'Педагогика',
            period: 'Весь год',
            organizer: 'ЦТРТЛТ',
            city: 'Самарская обл.',
            project: 'Основные',
            form: 'Очно-заочная',
            dot: 'full',
            ovz: true
        }
    ];

    const programs = [];
    for (let i = 0; i < 50; i++) {
        const item = basePrograms[i % basePrograms.length];
        programs.push({
            ...item,
            title: `${item.title} #${i + 1}`,
            date: new Date(2024, 0, 1 + i).toISOString().slice(0, 10),
            cost: item.cost + i * 500
        });
    }

    const renderPrograms = () => {
        if (!programListEl) return;

        const selectedForms = [
            formRemote?.checked ? 'Заочная' : null,
            formFulltime?.checked ? 'Очная' : null,
            formMixed?.checked ? 'Очно-заочная' : null
        ].filter(Boolean);
        const filterDot = dotFull?.checked ? 'full' : (dotPartial?.checked ? 'partial' : null);
        const minCost = Number(priceMin?.value) || 0;
        const maxInput = Number(priceMax?.value);
        const maxCost = maxInput > 0 ? maxInput : 500000;

        let filtered = programs.filter(p => currentCategory === 'all' || (p.categories || '').includes(currentCategory));

        filtered = filtered.filter(p => p.cost >= Math.min(minCost, maxCost) && p.cost <= Math.max(minCost, maxCost));

        if (selectedForms.length) {
            filtered = filtered.filter(p => selectedForms.some(f => p.form.includes(f)));
        }
        if (filterDot) {
            filtered = filtered.filter(p => p.dot === filterDot);
        }
        if (ovzCheck?.checked) {
            filtered = filtered.filter(p => p.ovz);
        }
        filtered = filtered.filter(p => {
            if (filterCenter && filterCenter.value !== 'Все' && p.center !== filterCenter.value) return false;
            if (filterCompetence && filterCompetence.value !== 'Любые' && p.competence !== filterCompetence.value) return false;
            if (filterPeriod && filterPeriod.value !== 'Все' && p.period !== filterPeriod.value) return false;
            if (filterOrganizer && filterOrganizer.value !== 'Все' && p.organizer !== filterOrganizer.value) return false;
            if (filterCity && filterCity.value !== 'Все' && p.city !== filterCity.value) return false;
            if (filterProject && filterProject.value !== 'Все' && p.project !== filterProject.value) return false;
            return true;
        });

        if (currentSort === 'alpha') {
            filtered = filtered.sort((a, b) => a.title.localeCompare(b.title));
        } else {
            filtered = filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        }

        const total = filtered.length;
        const totalPages = Math.max(1, Math.ceil(total / pageSize));
        currentPage = Math.min(currentPage, totalPages);
        const start = (currentPage - 1) * pageSize;
        const pageItems = filtered.slice(start, start + pageSize);

        programListEl.innerHTML = pageItems.map(p => `
            <article class="program-card">
                <div class="program-thumb">
                    <div class="thumb-badge">${p.label}</div>
                    <div class="thumb-duration"><span class="duration-dot"></span>${p.hours} часов</div>
                </div>
                <div class="program-info">
                    <div class="program-meta-row">
                        <span class="program-tag">${p.tag}</span>
                    </div>
                    <h3>${p.title}</h3>
                    <p>${p.desc}</p>
                    <div class="program-meta">
                        <span>Стоимость: ${p.cost.toLocaleString('ru-RU')} ?</span>
                    </div>
                    <div class="program-actions">
                        <a class="btn" href="signup.html">Оставить заявку</a>
                        <a class="link-ghost" href="#">Подробнее</a>
                    </div>
                </div>
            </article>
        `).join('');

        if (programCountEl) {
            programCountEl.textContent = `Найдено ${total} программ`;
        }

        if (paginationEl) {
            const pages = [];
            for (let i = 1; i <= totalPages; i++) pages.push(i);
            paginationEl.innerHTML = `
                <div class="pager">
                    ${pages.map(p => `<button data-page="${p}" class="${p === currentPage ? 'active' : ''}">${p}</button>`).join('')}
                </div>
                <div class="page-size">
                    <span>Отображать по:</span>
                    ${pageSizeButtons.map(size => `<button data-size="${size}" class="${size === pageSize ? 'active' : ''}">${size}</button>`).join('')}
                </div>
            `;
            paginationEl.querySelectorAll('.pager button').forEach(btn => {
                btn.addEventListener('click', () => {
                    currentPage = Number(btn.dataset.page) || 1;
                    renderPrograms();
                });
            });
            paginationEl.querySelectorAll('.page-size button').forEach(btn => {
                btn.addEventListener('click', () => {
                    pageSize = Number(btn.dataset.size) || 10;
                    currentPage = 1;
                    renderPrograms();
                });
            });
        }
    };

    const triggerFilters = () => {
        currentPage = 1;
        renderPrograms();
    };

    sidebarSelects.forEach(sel => sel.addEventListener('change', triggerFilters));
    sidebarChecks.forEach(ch => ch.addEventListener('change', triggerFilters));

    sortButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            sortButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSort = btn.dataset.sort || 'date';
            renderPrograms();
        });
    });

    renderPrograms();

    // Слайдер новостей управляем в index.html локальным скриптом

    // ???????????? ????????? (4 ?? 8, ????? ?????? ~1.8?)
    const partnersTrack = document.querySelector('.partners-track');
    const partnersViewport = document.querySelector('.partners-viewport');
    const visiblePartners = 4;
    let partnersTimer = null;
    let partnersAnimating = false;
    let partnersDirection = 1;
    let dragStartX = null;
    let dragDelta = 0;

    function getPartnerShift() {
        if (!partnersTrack || !partnersTrack.firstElementChild) return 0;
        const first = partnersTrack.firstElementChild;
        const styles = getComputedStyle(partnersTrack);
        const gap = parseFloat(styles.columnGap || styles.gap || 0);
        return first.getBoundingClientRect().width + gap;
    }

    function hardResetPartners() {
        if (!partnersTrack) return;
        partnersTrack.style.transition = 'none';
        partnersTrack.style.transform = 'translateX(0)';
        partnersAnimating = false;
        void partnersTrack.offsetWidth;
        partnersTrack.style.transition = 'transform 0.7s ease';
    }

    function slidePartners(direction = 1) {
        if (!partnersTrack || partnersTrack.children.length <= visiblePartners || partnersAnimating) return;
        const shift = getPartnerShift();
        if (!shift) return;
        partnersAnimating = true;
        partnersDirection = direction;

        if (direction > 0) {
            partnersTrack.style.transition = 'transform 0.7s ease';
            partnersTrack.style.transform = `translateX(-${shift}px)`;
        } else {
            const last = partnersTrack.lastElementChild;
            if (last) {
                partnersTrack.style.transition = 'none';
                partnersTrack.insertBefore(last, partnersTrack.firstElementChild);
                partnersTrack.style.transform = `translateX(-${shift}px)`;
                void partnersTrack.offsetWidth;
                partnersTrack.style.transition = 'transform 0.7s ease';
                partnersTrack.style.transform = 'translateX(0)';
            }
        }
    }

    function startPartnersAutoplay() {
        if (partnersTimer || !partnersTrack || partnersTrack.children.length <= visiblePartners) return;
        partnersTimer = setInterval(() => slidePartners(1), 1900);
    }

    function stopPartnersAutoplay() {
        if (!partnersTimer) return;
        clearInterval(partnersTimer);
        partnersTimer = null;
    }

    function onPartnerDown(e) {
        if (!partnersTrack) return;
        stopPartnersAutoplay();
        dragStartX = e.clientX ?? (e.touches && e.touches[0].clientX) ?? 0;
        dragDelta = 0;
        partnersTrack.style.transition = 'none';
    }

    function onPartnerMove(e) {
        if (dragStartX === null || !partnersTrack) return;
        const currentX = e.clientX ?? (e.touches && e.touches[0].clientX) ?? 0;
        dragDelta = currentX - dragStartX;
        partnersTrack.style.transform = `translateX(${dragDelta}px)`;
    }

    function onPartnerUp() {
        if (dragStartX === null || !partnersTrack) return;
        const shift = getPartnerShift();
        const threshold = shift * 0.3;
        partnersTrack.style.transition = 'transform 0.35s ease';

        if (dragDelta < -threshold) {
            partnersAnimating = true;
            partnersDirection = 1;
            partnersTrack.style.transform = `translateX(-${shift}px)`;
        } else if (dragDelta > threshold) {
            const last = partnersTrack.lastElementChild;
            if (last) {
                partnersAnimating = true;
                partnersDirection = -1;
                partnersTrack.style.transition = 'none';
                partnersTrack.insertBefore(last, partnersTrack.firstElementChild);
                partnersTrack.style.transform = `translateX(-${shift}px)`;
                void partnersTrack.offsetWidth;
                partnersTrack.style.transition = 'transform 0.35s ease';
                partnersTrack.style.transform = 'translateX(0)';
            } else {
                hardResetPartners();
            }
        } else {
            hardResetPartners();
        }

        dragStartX = null;
        dragDelta = 0;
        startPartnersAutoplay();
    }

    partnersTrack?.addEventListener('transitionend', () => {
        if (!partnersTrack || !partnersAnimating) return;
        if (partnersDirection > 0) {
            const first = partnersTrack.firstElementChild;
            if (first) {
                partnersTrack.appendChild(first);
            }
        }
        hardResetPartners();
    });

    partnersViewport?.addEventListener('mouseenter', stopPartnersAutoplay);
    partnersViewport?.addEventListener('mouseleave', startPartnersAutoplay);
    partnersViewport?.addEventListener('pointerdown', (e) => {
        partnersViewport.setPointerCapture(e.pointerId);
        onPartnerDown(e);
    });
    partnersViewport?.addEventListener('pointermove', onPartnerMove);
    partnersViewport?.addEventListener('pointerup', (e) => {
        partnersViewport.releasePointerCapture(e.pointerId);
        onPartnerUp();
    });
    partnersViewport?.addEventListener('pointercancel', onPartnerUp);
    partnersViewport?.addEventListener('pointerleave', () => {
        if (dragStartX !== null) onPartnerUp();
    });
    window.addEventListener('resize', () => {
        hardResetPartners();
    });

    if (partnersTrack && partnersTrack.children.length) {
        hardResetPartners();
        startPartnersAutoplay();
    }

    // ???????? ?????? ??????? ????????? ?? ???????? ????????
    const infoNavLinks = document.querySelectorAll('.info-nav a[href^="#"]');
    const infoSections = Array.from(infoNavLinks)
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    function setActiveInfo(id) {
        infoNavLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${id}`);
        });
    }

    if (infoSections.length) {
        infoNavLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href');
                const targetEl = targetId ? document.querySelector(targetId) : null;
                if (targetEl) {
                    e.preventDefault();
                    const offset = 140;
                    const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                    setActiveInfo(targetId.replace('#', ''));
                }
            });
        });

        // ????????? ??????? ????? ??? ??????? ????
        const initialHash = window.location.hash && window.location.hash.slice(1);
        if (initialHash) {
            setActiveInfo(initialHash);
        }
    }

    // ??????? ????????? ????????? ??? ???????
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealTargets = document.querySelectorAll([
        'section',
        '.direction-card',
        '.news-card',
        '.stat-item',
        '.contact-grid > div',
        '.contact-form',
        '.info-category',
        '.direction-tab',
        '.program-card',
        '.tile',
        '.service-cards article',
        '.doc-grid article',
        '.cta .shell > *',
        '.news-header',
        '.news-nav',
        '.news-track'
    ].join(', '));

    // Отключаем анимации появления/скролла
    if (revealTargets.length) {
        revealTargets.forEach(el => {
            el.classList.remove('reveal');
            el.classList.add('revealed');
        });
    }

    // ???????? ????? ? ????? ??????????
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    const counted = new WeakSet();

    function animateNumber(el, target, duration = 3000) {
        const start = performance.now();
        const startVal = 0;
        const endVal = Number(target) || 0;
        const step = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            const value = Math.round(startVal + (endVal - startVal) * progress);
            el.textContent = value.toLocaleString('ru-RU');
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };
        requestAnimationFrame(step);
    }

    if (statNumbers.length) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    if (!counted.has(el)) {
                        const target = el.dataset.target;
                        animateNumber(el, target, el.classList.contains('stat-total') ? 4000 : 3000);
                        counted.add(el);
                    }
                }
            });
        }, { threshold: 0.3 });

        statNumbers.forEach(el => {
            el.textContent = '0';
            statsObserver.observe(el);
        });
    }
});
