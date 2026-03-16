document.addEventListener('DOMContentLoaded', () => {
    // ---- Mobile Menu Toggle ----
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const navLinks = document.querySelectorAll('.mobile-menu .nav-links a');

    if (hamburgerBtn && mobileMenu && closeMenu) {
        hamburgerBtn.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            document.body.style.overflow = 'hidden'; // prevent background scrolling
        });

        closeMenu.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ---- Theme Toggle (Light/Dark Remix) ----
    const themeToggle = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;

    // Check saved theme or default to dark (based on HTML data-theme="dark")
    const savedTheme = localStorage.getItem('kb-theme');

    if (savedTheme === 'light') {
        htmlEl.removeAttribute('data-theme');
    } else {
        htmlEl.setAttribute('data-theme', 'dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (htmlEl.hasAttribute('data-theme')) {
                // Currently dark, switch to light
                htmlEl.removeAttribute('data-theme');
                localStorage.setItem('kb-theme', 'light');
            } else {
                // Currently light, switch to dark
                htmlEl.setAttribute('data-theme', 'dark');
                localStorage.setItem('kb-theme', 'dark');
            }
        });
    }

    // ---- Custom Select Dropdown ----
    const nativeSelects = document.querySelectorAll('.form-select');
    nativeSelects.forEach(select => {
        // Hide original select
        select.style.display = 'none';

        // Build wrapper
        const wrapper = document.createElement('div');
        wrapper.className = 'custom-select-wrapper';
        select.parentNode.insertBefore(wrapper, select);
        wrapper.appendChild(select);

        // Build trigger
        const trigger = document.createElement('div');
        trigger.className = 'custom-select-trigger';
        trigger.innerHTML = `<span class="placeholder">${select.options[select.selectedIndex].text}</span><div class="arrow"></div>`;
        wrapper.appendChild(trigger);

        // Build options container
        const optionsList = document.createElement('div');
        optionsList.className = 'custom-options';

        Array.from(select.options).forEach((option, index) => {
            if (index === 0) return; // Skip placeholder

            const customOption = document.createElement('span');
            customOption.className = 'custom-option';
            customOption.textContent = option.text;
            customOption.dataset.value = option.value;

            customOption.addEventListener('click', function (e) {
                e.stopPropagation(); // prevent bubbling to document
                select.value = this.dataset.value;
                const span = trigger.querySelector('span');
                span.textContent = this.textContent;
                span.classList.remove('placeholder');
                // Trigger change event on native select in case anything else listens
                select.dispatchEvent(new Event('change'));

                optionsList.classList.remove('open');
                trigger.classList.remove('open');
            });

            optionsList.appendChild(customOption);
        });

        wrapper.appendChild(optionsList);

        // Toggle open/close
        trigger.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            // Close other open selects
            document.querySelectorAll('.custom-select-trigger.open').forEach(t => {
                if (t !== trigger) {
                    t.classList.remove('open');
                    t.nextElementSibling.classList.remove('open');
                }
            });
            this.classList.toggle('open');
            optionsList.classList.toggle('open');
        });
    });

    // Close options when clicking outside
    document.addEventListener('click', () => {
        document.querySelectorAll('.custom-select-trigger.open').forEach(trigger => {
            trigger.classList.remove('open');
            trigger.nextElementSibling.classList.remove('open');
        });
    });

    // ---- Partner Form Redirect ----
    const partnerForms = document.querySelectorAll('.contact-form');
    partnerForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const select = form.querySelector('.form-select');
            if (select && select.value) {
                window.open(`https://t.me/KerimBozkurt_bot?start=join_${select.value}`, '_blank');
            } else {
                // Flash red if nothing selected
                const trigger = form.querySelector('.custom-select-trigger');
                if (trigger) {
                    trigger.style.borderColor = 'red';
                    setTimeout(() => trigger.style.borderColor = '', 1000);
                }
            }
        });
    });
});
