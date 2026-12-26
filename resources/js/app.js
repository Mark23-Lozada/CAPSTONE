document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.querySelector('[data-toggle-password]');
    const passwordInput = document.getElementById('password');

    if (toggleButton && passwordInput) {
        const iconShow = toggleButton.querySelector('[data-icon-show]');
        const iconHide = toggleButton.querySelector('[data-icon-hide]');

        toggleButton.addEventListener('click', () => {
            const shouldShow = passwordInput.type === 'password';
            passwordInput.type = shouldShow ? 'text' : 'password';
            toggleButton.setAttribute('aria-pressed', String(shouldShow));
            toggleButton.setAttribute('aria-label', shouldShow ? 'Hide password' : 'Show password');

            if (iconShow && iconHide) {
                iconShow.classList.toggle('hidden', shouldShow);
                iconHide.classList.toggle('hidden', !shouldShow);
            }
        });
    }

    const previewForm = document.querySelector('[data-auth-unavailable]');
    const notice = document.getElementById('auth-unavailable-notice');
    const triggers = document.querySelectorAll('[data-unavailable-trigger]');

    if (previewForm && notice) {
        const showNotice = () => {
            notice.classList.remove('hidden');
            notice.classList.add('flex');
            notice.focus?.();
        };

        previewForm.addEventListener('submit', (event) => {
            event.preventDefault();
            showNotice();
        });

        triggers.forEach((trigger) => {
            trigger.addEventListener('click', (event) => {
                event.preventDefault();
                showNotice();
            });
        });
    }
});
