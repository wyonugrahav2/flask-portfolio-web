export function initTheme() {
    const root = document.documentElement;
    const STORAGE_KEY = 'portfolio-theme';

    const applyTheme = (theme) => {
        if (theme === 'light') {
            root.setAttribute('data-theme', 'light');
        } else {
            root.removeAttribute('data-theme');
        }
        document.querySelectorAll('.theme-toggle-btn i').forEach((icon) => {
            icon.className = theme === 'light' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
        });
    };

    const saved = localStorage.getItem(STORAGE_KEY);
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(saved || (prefersLight ? 'light' : 'dark'));

    document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
            const next = current === 'light' ? 'dark' : 'light';
            applyTheme(next);
            localStorage.setItem(STORAGE_KEY, next);
        });
    });
}

export function initSidebar() {
    const shell = document.querySelector('.app-shell');
    if (!shell) return;

    const collapseBtn = document.querySelector('.sidebar-collapse-btn');
    const mobileBtn = document.querySelector('.topbar-mobile-toggle');
    const overlay = document.querySelector('.sidebar-overlay');

    const COLLAPSE_KEY = 'portfolio-sidebar-collapsed';
    if (localStorage.getItem(COLLAPSE_KEY) === '1' && window.innerWidth > 992) {
        shell.classList.add('is-collapsed');
    }

    collapseBtn?.addEventListener('click', () => {
        shell.classList.toggle('is-collapsed');
        localStorage.setItem(COLLAPSE_KEY, shell.classList.contains('is-collapsed') ? '1' : '0');
    });

    mobileBtn?.addEventListener('click', () => {
        shell.classList.toggle('is-mobile-open');
    });

    overlay?.addEventListener('click', () => {
        shell.classList.remove('is-mobile-open');
    });
}
