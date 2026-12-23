(function () {
    const root = document.documentElement;

    function getStoredTheme() {
        try {
            return localStorage.getItem('theme');
        } catch {
            return null;
        }
    }

    function storeTheme(theme) {
        try {
            localStorage.setItem('theme', theme);
        } catch {}
    }

    function getSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }

    function applyTheme(theme) {
        root.classList.toggle('dark', theme === 'dark');
    }

    function setupThemeToggle() {
        const button = document.getElementById('theme-toggle');
        if (!button) return;
        button.addEventListener('click', function () {
            const isDark = root.classList.toggle('dark');
            storeTheme(isDark ? 'dark' : 'light');
        });
    }

    function setupMenuToggle() {
        const menu = document.querySelector('.menu');
        const toggleBtn = document.querySelector('.menu-toggle');
        if (!toggleBtn || !menu) return;
        toggleBtn.addEventListener('click', function () {
            const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
            toggleBtn.classList.toggle('is-active');
            toggleBtn.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
            toggleBtn.setAttribute('aria-label', isExpanded ? 'Open Menu' : 'Close Menu');
            menu.classList.toggle('is-visible');
        });
    }

    function setupCopyUrl() {
        const copyButton = document.querySelector('.copy-url-button');
        if (!copyButton || !navigator.clipboard) return;
        copyButton.addEventListener('click', async function () {
            const url = window.location.href;
            const label = copyButton.innerText;
            try {
                await navigator.clipboard.writeText(url);
                copyButton.innerText = 'Copied';
                setTimeout(function () {
                    copyButton.innerText = label;
                }, 2500);
            } catch {}
        });
    }

    // Phase 3/4 stub: replace VISITOR_API_URL with your AWS API Gateway endpoint later.
    const VISITOR_API_URL = '';

    async function loadVisitorCount() {
        const counterEl = document.getElementById('visitor-count');
        if (!counterEl) return;
        if (!VISITOR_API_URL) {
            counterEl.textContent = counterEl.textContent || '0';
            return;
        }
        try {
            const response = await fetch(VISITOR_API_URL, { method: 'POST' });
            if (!response.ok) return;
            const data = await response.json();
            if (typeof data.count === 'number' || typeof data.count === 'string') {
                counterEl.textContent = String(data.count);
            }
        } catch (err) {
            console.warn('Visitor counter unavailable:', err);
        }
    }

    applyTheme(getStoredTheme() || getSystemTheme());

    document.addEventListener('DOMContentLoaded', function () {
        setupThemeToggle();
        setupMenuToggle();
        setupCopyUrl();
        loadVisitorCount();
    });
})();
