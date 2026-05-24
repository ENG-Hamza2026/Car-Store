document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        const action = this.querySelector('button').innerText;
        const confirmMsg = `هل أنت متأكد من ${action} على هذا الطلب؟`;
        
        if (!confirm(confirmMsg)) {
            e.preventDefault();
        } else {
            console.log(`جاري تنفيذ عملية: ${action} بطلب من المدير حمزة`);
        }
    });
});

// وظيفة اختيارية لتلوين الصفوف بناءً على الحالة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    console.log("نظام إدارة الحجوزات جاهز..");
});