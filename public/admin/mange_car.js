document.addEventListener('DOMContentLoaded', () => {
    // التأكيد عند الضغط على زر المسح
    const deleteButtons = document.querySelectorAll('.btn-confirm');
    
    deleteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (!confirm('هل أنت متأكد من مسح هذه السيارة نهائياً يا حمزة؟')) {
                e.preventDefault();
            } else {
                console.log("جاري المسح من الداتابيز...");
            }
        });
    });

    console.log("لوحة إدارة السيارات جاهزة.");
});