// public/user/register.js

document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.querySelector('form');

    registerForm.addEventListener('submit', (e) => {
        const password = document.querySelector('input[name="password"]').value;
        const phone = document.querySelector('input[name="phone"]').value;
        const name = document.querySelector('input[name="name"]').value;

        // 1. التأكد من طول كلمة المرور
        if (password.length < 6) {
            e.preventDefault(); // منع إرسال الفورم
            alert('يصاحبي كلمة المرور لازم تكون على الأقل 6 حروف أو أرقام');
            return;
        }

        // 2. التأكد من رقم الهاتف (مثلاً لازم يكون 11 رقم)
        if (phone.length !== 11 || isNaN(phone)) {
            e.preventDefault();
            alert('رقم الموبايل ده مش مظبوط، تأكد إنه 11 رقم');
            return;
        }

        // 3. رسالة ترحيب بسيطة قبل الإرسال
        console.log(`أهلاً بك يا ${name}، جاري إنشاء حسابك في حمزة ستور...`);
    });
});