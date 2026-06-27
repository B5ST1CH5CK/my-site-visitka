document.addEventListener('DOMContentLoaded', function() {

    const phoneInput = document.querySelector('input[type="tel"]');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = this.value.replace(/\D/g, '');
            
            if (value.startsWith('8') || value.startsWith('7')) {
                if (value.startsWith('8')) {
                    value = '8' + value.substring(1);
                } else if (value.startsWith('7')) {
                    value = '7' + value.substring(1);
                }
                
                let formatted = '';
                if (value.length > 0) {
                    formatted = '+' + value.charAt(0);
                }
                if (value.length > 1) {
                    formatted += ' (' + value.substring(1, 4);
                }
                if (value.length > 4) {
                    formatted += ') ' + value.substring(4, 7);
                }
                if (value.length > 7) {
                    formatted += '-' + value.substring(7, 9);
                }
                if (value.length > 9) {
                    formatted += '-' + value.substring(9, 11);
                }
                this.value = formatted;
            } 
            else if (value.startsWith('0') || value.startsWith('3')) {
                if (value.startsWith('0')) {
                    value = '0' + value.substring(1);
                } else if (value.startsWith('3')) {
                    value = '3' + value.substring(1);
                }
                
                let formatted = '';
                if (value.length > 0) {
                    formatted = '+' + value.charAt(0);
                }
                if (value.length > 1) {
                    formatted += value.charAt(1);
                }
                if (value.length > 2) {
                    formatted += ' (' + value.substring(2, 5);
                }
                if (value.length > 5) {
                    formatted += ') ' + value.substring(5, 8);
                }
                if (value.length > 8) {
                    formatted += '-' + value.substring(8, 10);
                }
                if (value.length > 10) {
                    formatted += '-' + value.substring(10, 12);
                }
                this.value = formatted;
            }
            else if (value.length > 0 && ['2','3','4','9'].includes(value.charAt(0))) {
                let formatted = '+375';
                if (value.length > 3) {
                    formatted += ' (' + value.substring(3, 5);
                }
                if (value.length > 5) {
                    formatted += ') ' + value.substring(5, 8);
                }
                if (value.length > 8) {
                    formatted += '-' + value.substring(8, 10);
                }
                if (value.length > 10) {
                    formatted += '-' + value.substring(10, 12);
                }
                this.value = formatted;
            }
        });

        phoneInput.placeholder = '+7 (999) 999-99-99';
    }

    const themeToggle = document.createElement('button');
    themeToggle.id = 'theme-toggle';
    themeToggle.innerHTML = '🌙';
    document.body.prepend(themeToggle);

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '☀️';
    }

    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.innerHTML = isDark ? '☀️' : '🌙';
    });

    const modal = document.getElementById('download-modal');
    const closeBtn = document.getElementById('modal-close-btn');

    if (modal && closeBtn) {
        const downloadLinks = document.querySelectorAll('a[download]');

        downloadLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                modal.classList.add('show');
            });
        });

        closeBtn.addEventListener('click', function() {
            modal.classList.remove('show');
        });

        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    }
});