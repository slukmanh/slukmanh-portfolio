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

    function setupContactForm() {
        const form = document.getElementById('contact-form');
        const statusEl = document.getElementById('contact-status');
        if (!form) return;
        form.addEventListener('submit', async function (event) {
            if (window.location.protocol === 'file:') {
                return;
            }
            event.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalLabel = submitBtn ? submitBtn.textContent : 'Send Message';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
            }
            if (statusEl) {
                statusEl.textContent = '';
            }
            try {
                const email = 'sayyidlukmanulhakeemk@gmail.com';
                const response = await fetch('https://formsubmit.co/ajax/' + email, {
                    method: 'POST',
                    headers: { Accept: 'application/json' },
                    body: new FormData(form)
                });
                const result = await response.json().catch(function () {
                    return {};
                });
                if (response.ok && (result.success === 'true' || result.success === true || !result.message)) {
                    form.reset();
                    if (statusEl) {
                        statusEl.textContent = 'Message sent — thank you!';
                    }
                } else {
                    if (statusEl) {
                        statusEl.textContent = result.message || 'Could not send message. Please email directly.';
                    }
                }
            } catch {
                if (statusEl) {
                    statusEl.textContent = 'Network error. Please email sayyidlukmanulhakeemk@gmail.com directly.';
                }
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalLabel;
                }
            }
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
        setupContactForm();
        loadVisitorCount();
    });
})();
