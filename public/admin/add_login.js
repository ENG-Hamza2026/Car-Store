document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('form');
    const loginBtn = document.querySelector('.login-btn');
    const btnText = loginBtn.querySelector('span');
    const btnIcon = loginBtn.querySelector('i');

    loginForm.addEventListener('submit', function (e) {
        // 1. تغيير شكل الزرار لحالة التحميل
        loginBtn.style.pointerEvents = 'none'; // منع الضغط مرة تانية
        loginBtn.style.opacity = '0.7';
        btnText.innerText = 'جاري التحقق...';
        btnIcon.className = 'fas fa-spinner fa-spin'; // إضافة أيقونة التحميل

        // ملاحظة: الفورم هتكمل مسارها الطبيعي لـ /add_login 
        // لأننا مصلحنا الـ Action في ملف الـ EJS
    });

    // 2. تحسين تجربة المستخدم: إزالة رسائل الأخطاء عند البدء في الكتابة من جديد
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = '#ddd';
        });
    });
});