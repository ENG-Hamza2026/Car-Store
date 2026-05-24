// استهداف العناصر
const imageInput = document.getElementById('imageInput');
const currentCarImg = document.getElementById('currentCarImg');

// تحديث المعاينة فوراً عند تغيير رابط الصورة
imageInput.addEventListener('input', function() {
    if (this.value) {
        currentCarImg.src = this.value;
        console.log("تم تحديث معاينة الصورة يا حمزة!");
    }
});

// تنبيه بسيط عند محاولة الحفظ
const editForm = document.querySelector('form');
editForm.addEventListener('submit', function() {
    const brand = document.querySelector('input[name="brand"]').value;
    const model = document.querySelector('input[name="model"]').value;
    
    // إشعار في الكونسول (مفيد ليك وأنت بتعمل ديبرج)
    console.log(`جاري تحديث بيانات ${brand} ${model}...`);
});

// إضافة تأثير عند التركيز على الحقول
const inputs = document.querySelectorAll('.form-control');
inputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.style.transform = "scale(1.01)";
        input.style.transition = "0.2s";
    });
    input.addEventListener('blur', () => {
        input.style.transform = "scale(1)";
    });
});