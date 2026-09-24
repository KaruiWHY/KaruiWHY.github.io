/* Apply the preference before styles load to avoid a light flash on dark pages. */
(() => {
    const key = 'haoyang-theme';
    const root = document.documentElement;
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    let preference = null;
    let button;
    try { preference = localStorage.getItem(key); } catch (_) { /* Storage may be disabled. */ }
    if (!['light', 'dark'].includes(preference)) preference = null;

    function apply() {
        const theme = preference || (system.matches ? 'dark' : 'light');
        root.dataset.theme = theme;
        root.style.colorScheme = theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#111214' : '#f5f5f7');
        if (button) {
            const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
            button.setAttribute('aria-label', label);
            button.title = label;
        }
    }
    apply();
    system.addEventListener('change', () => { if (!preference) apply(); });
    window.addEventListener('storage', event => {
        if (event.key !== key && event.key !== null) return;
        preference = ['light', 'dark'].includes(event.newValue) ? event.newValue : null;
        apply();
    });
    document.addEventListener('DOMContentLoaded', () => {
        const nav = document.querySelector('.nav-links');
        if (!nav) return;
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-toggle';
        button.innerHTML = '<svg class="theme-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg><svg class="theme-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/></svg>';
        button.addEventListener('click', () => {
            preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem(key, preference); } catch (_) { /* Keep the in-page choice working. */ }
            apply();
        });
        nav.insertBefore(button, nav.querySelector('.menu-toggle'));
        apply();
        // Enable transitions after the initial theme has painted. Leave them in
        // place so rapid reversals continue from the current interpolated frame.
        requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('theme-ready')));
    });
})();
