// وظيفة تجريبية للحجز
function addToCart(carId) {
    console.log("تم اختيار السيارة رقم: " + carId);
    alert("تم إضافة السيارة لطلبات الحجز، سيتم توجيهك قريباً.");
}

// تأثير بسيط عند تحميل الصفحة ونظام الإشعارات
document.addEventListener('DOMContentLoaded', () => {
    // 1. تأثير ظهور الكروت التدريجي (موجود في كودك الأصلي)
    const cards = document.querySelectorAll('.car-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transition = 'opacity 0.5s ease ' + (index * 0.1) + 's';
        setTimeout(() => {
            card.style.opacity = '1';
        }, 10);
    });

    // 2. التحقق من وجود إشعارات جديدة (الجرس)
    const notificationDot = document.querySelector('.dot');
    const bellIcon = document.querySelector('.notification-btn i');

    if (notificationDot) {
        console.log("إشعار: لديك تحديث في حالة الحجز الخاصة بك.");
        
        // إضافة حركة اهتزاز بسيطة للجرس كل 5 ثواني لتنبيه اليوزر
        setInterval(() => {
            bellIcon.style.transition = "transform 0.5s ease";
            bellIcon.style.transform = "rotate(20deg)";
            setTimeout(() => {
                bellIcon.style.transform = "rotate(-20deg)";
                setTimeout(() => {
                    bellIcon.style.transform = "rotate(0deg)";
                }, 100);
            }, 100);
        }, 5000);
    }
});