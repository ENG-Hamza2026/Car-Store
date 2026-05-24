// public/main.js

document.addEventListener('DOMContentLoaded', () => {
    console.log("Hamza Store Frontend Service: Active");

    // 1. تأثير التمرير السلس (Smooth Scroll)
    // لو ضفت زرار "استكشف" بينزل للمحتوى بسلاسة
    const scrollBtn = document.getElementById('scrollBtn');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
    }

    // 2. تغيير شفافية الهيدر عند التمرير (Navbar Scroll Effect)
    // بيدي شكل شيك لما المستخدم يبدأ ينزل لتحت
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
            header.style.transition = '0.4s';
        } else {
            header.style.backgroundColor = 'transparent';
        }
    });

    // 3. منع إعادة تحميل الصفحة عند الضغط على أزرار معينة (اختياري)
    // مفيد لو عايز تضيف حركات Animation قبل الانتقال لصفحة المنتجات
    const productLink = document.querySelector('.btn-green');
    if (productLink) {
        productLink.addEventListener('click', (e) => {
            console.log("جاري الانتقال إلى معرض السيارات...");
            // هنا ممكن تضيف Spinner أو Loading بسيط قبل ما الـ Link يشتغل
        });
    }

    // 4. معالجة الأخطاء البسيطة للصور
    // لو صورة الخلفية أو أي صورة في الصفحة مهنجة، بيعرض لون بديل
    document.querySelectorAll('img').forEach(img => {
        img.onerror = function() {
            this.style.display = 'none';
            this.parentElement.style.backgroundColor = '#333';
        };
    });
});