document.addEventListener('DOMContentLoaded', () => {
    const statusBadge = document.querySelector('.badge');
    
    // تأثير بسيط عند التحميل
    console.log("تم تحميل بيانات الحجز الخاصة بك بنجاح");

    // يمكن إضافة منطق هنا لإرسال تنبيه للمتصفح إذا كانت الحالة 'approved'
    if (statusBadge && statusBadge.classList.contains('bg-success')) {
        confettiEffect(); // دالة وهمية للاحتفال بالقبول
    }
});

function confettiEffect() {
    console.log("مبروك! تم قبول طلبك.");
}