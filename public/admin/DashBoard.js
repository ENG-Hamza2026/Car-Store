// dashboard.js - كود التفاعل الخاص بالواجهة الأمامية

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. التحكم في القائمة الجانبية (Sidebar Toggle) للموبايل
    const sidebar = document.querySelector('.sidebar');
    const toggleBtn = document.querySelector('.toggle-sidebar'); // لو ضفت زرار للموبايل
    
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // 2. تفعيل الروابط عند الضغط عليها
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 3. تأثيرات بصرية عند التمرير (Scroll Effects)
    const cards = document.querySelectorAll('.stat-card');
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease-out';
        observer.observe(card);
    });

    // 4. تنسيق أرقام العملات تلقائياً (Currency Formatting)
    const priceElements = document.querySelectorAll('.number');
    priceElements.forEach(el => {
        if (el.innerText.includes('ج.م')) {
            let val = parseInt(el.innerText.replace(/\D/g, ''));
            if (!isNaN(val)) {
                el.innerText = val.toLocaleString('ar-EG') + ' ج.م';
            }
        }
    });
});