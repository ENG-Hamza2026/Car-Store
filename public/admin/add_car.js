document.addEventListener('DOMContentLoaded', () => {
    const carImageInput = document.getElementById('carImageInput');
    const imagePreview = document.getElementById('imagePreview');

    // كود المعاينة الفورية للصورة
    carImageInput.addEventListener('change', function() {
        const file = this.files[0];
        
        if (file) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                // استبدال أيقونة الرفع بالصورة المختارة
                imagePreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                console.log("تمت معاينة صورة السيارة بنجاح يا مدير حمزة");
            }
            
            reader.readAsDataURL(file);
        } else {
            // إعادة الشكل الأصلي لو مفيش صورة
            imagePreview.innerHTML = `
                <i class="fas fa-cloud-upload-alt upload-icon"></i>
                <p>اضغط لاختيار صورة</p>
            `;
        }
    });

    // إضافة تأثير "جاري الإرسال" عند الضغط على الزرار
    const form = document.querySelector('form');
    form.addEventListener('submit', () => {
        const btn = document.querySelector('.btn-add-submit');
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الرفع...';
        btn.style.opacity = '0.7';
        btn.style.pointerEvents = 'none';
    });
});