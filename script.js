// Poloni Perfumaria - Layout Switcher
document.addEventListener('DOMContentLoaded', () => {
    const layoutButtons = document.querySelectorAll('.layout-btn');
    const layouts = document.querySelectorAll('.layout');
    const themeToggle = document.getElementById('themeToggle');
    const themePanel = document.getElementById('themePanel');

    // Toggle theme panel
    if (themeToggle && themePanel) {
        themeToggle.addEventListener('click', () => {
            themePanel.classList.toggle('open');
            themeToggle.classList.toggle('active');
        });

        // Close panel when clicking outside
        document.addEventListener('click', (e) => {
            if (!themePanel.contains(e.target) && !themeToggle.contains(e.target)) {
                themePanel.classList.remove('open');
                themeToggle.classList.remove('active');
            }
        });
    }

    // Layout switching
    layoutButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetLayout = button.dataset.layout;

            // Update buttons
            layoutButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Update layouts
            layouts.forEach(layout => {
                layout.classList.remove('active');
                if (layout.id === targetLayout) {
                    layout.classList.add('active');
                }
            });

            // Save preference
            localStorage.setItem('poloni-theme', targetLayout);

            // Close panel after selection
            if (themePanel) {
                setTimeout(() => {
                    themePanel.classList.remove('open');
                    themeToggle.classList.remove('active');
                }, 300);
            }
        });
    });

    // Load saved theme preference
    const savedTheme = localStorage.getItem('poloni-theme');
    if (savedTheme) {
        const savedButton = document.querySelector(`[data-layout="${savedTheme}"]`);
        if (savedButton) {
            savedButton.click();
        }
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add to cart animation
    document.querySelectorAll('.add-btn, .natural-card button, .luxury-card button').forEach(btn => {
        btn.addEventListener('click', function () {
            const originalText = this.textContent;
            this.textContent = '✓ Adicionado!';
            this.style.background = '#4CAF50';
            this.style.color = 'white';
            this.style.borderColor = '#4CAF50';

            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '';
                this.style.color = '';
                this.style.borderColor = '';
            }, 1500);
        });
    });

    // Newsletter form
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input');
            const button = form.querySelector('button');

            if (input.value) {
                button.textContent = '✓ Inscrito!';
                input.value = '';

                setTimeout(() => {
                    button.textContent = 'Inscrever';
                }, 2000);
            }
        });
    });
});
