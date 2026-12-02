/* Progressive enhancement: content stays visible without JavaScript. */
(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Retain the displayed photograph until the requested image has decoded.
    const photo = document.querySelector('.about-photo');
    if (photo) {
        const root = document.documentElement;
        const images = {
            light: photo.querySelector('.about-photo-day'),
            dark: photo.querySelector('.about-photo-night')
        };
        const captions = {
            light: photo.querySelector('.about-caption-day'),
            dark: photo.querySelector('.about-caption-night')
        };
        let request = 0;
        let displayed = null;
        function expose(theme) {
            Object.keys(images).forEach(key => {
                images[key].setAttribute('aria-hidden', String(key !== theme));
                captions[key].setAttribute('aria-hidden', String(key !== theme));
            });
        }
        expose(root.dataset.theme);
        async function updatePhoto() {
            const token = ++request;
            let theme = root.dataset.theme === 'dark' ? 'dark' : 'light';
            try {
                await images[theme].decode();
            } catch (_) {
                if (token !== request || displayed) return;
                theme = theme === 'dark' ? 'light' : 'dark';
                try { await images[theme].decode(); } catch (_) { return; }
            }
            if (token !== request) return;
            photo.dataset.photoTheme = theme;
            expose(theme);
            if (!displayed) {
                requestAnimationFrame(() => requestAnimationFrame(() => {
                    photo.dataset.photoReady = '';
                }));
            }
            displayed = theme;
        }
        new MutationObserver(updatePhoto).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
        updatePhoto();
    }
    const navigation = document.querySelector('.navigation');
    const links = navigation.querySelector('.nav-links');
    const menu = document.createElement('div');
    menu.className = 'nav-menu';
    menu.id = 'navigation-menu';
    menu.append(...links.querySelectorAll('a'));
    links.prepend(menu);
    const menuButton = document.createElement('button');
    menuButton.type = 'button';
    menuButton.className = 'menu-toggle';
    menuButton.setAttribute('aria-controls', menu.id);
    menuButton.innerHTML = '<span></span><span></span>';
    links.append(menuButton);
    navigation.classList.add('menu-ready');
    const compact = matchMedia('(max-width: 640px)');
    function setMenu(open, restoreFocus = false) {
        navigation.classList.toggle('menu-open', open);
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
        menu.inert = compact.matches && !open;
        if (restoreFocus) menuButton.focus();
    }
    setMenu(false);
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', event => {
        if (event.target.closest('a')) setMenu(false, compact.matches);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') setMenu(false, true);
    });
    document.addEventListener('click', event => {
        if (!navigation.contains(event.target)) setMenu(false);
    });
    navigation.addEventListener('focusout', () => {
        requestAnimationFrame(() => {
            if (!navigation.contains(document.activeElement)) setMenu(false);
        });
    });
    compact.addEventListener('change', () => setMenu(false));
    // Deterministic, static stars: animate two layers, not dozens of particles.
    document.querySelectorAll('.star-field').forEach((field, layer) => {
        const fragment = document.createDocumentFragment();
        let seed = 137 + layer * 73;
        const random = () => {
            seed = (seed * 16807) % 2147483647;
            return (seed - 1) / 2147483646;
        };
        for (let i = 0; i < (layer ? 28 : 65); i++) {
            const star = document.createElement('i');
            star.style.left = `${random() * 100}%`;
            star.style.top = `${random() * 100}%`;
            star.style.setProperty('--star-size', `${layer ? 1.5 + random() : .7 + random()}px`);
            star.style.opacity = .35 + random() * .6;
            fragment.appendChild(star);
        }
        field.replaceChildren(fragment);
    });
    const sections = document.querySelectorAll('.reveal');
    let observer;

    function configureReveals() {
        observer?.disconnect();
        sections.forEach(section => section.classList.remove('is-pending'));
        if (motion.matches || !('IntersectionObserver' in window)) return;
        observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.remove('is-pending');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.08 });
        sections.forEach(section => {
            // Keep in-view and deep-linked content visible on load.
            if (section.getBoundingClientRect().top < window.innerHeight) return;
            section.classList.add('is-pending');
            observer.observe(section);
        });
    }
    configureReveals();
    motion.addEventListener('change', configureReveals);
    const header = document.querySelector('.site-header');
    let scheduled = false;
    function updateHeader() {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
        scheduled = false;
    }
    updateHeader();
    window.addEventListener('scroll', () => {
        if (scheduled) return;
        scheduled = true;
        window.requestAnimationFrame(updateHeader);
    }, { passive: true });
})();
