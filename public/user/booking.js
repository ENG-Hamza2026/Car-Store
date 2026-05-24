document.getElementById('bookingForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const data = {
        carID: document.getElementById('carID').value,
        fullName: document.getElementById('fullName').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value
    };

    try {
        const response = await fetch(`/user/booking/${data.carID}`, { // تأكد من المسار الكامل
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            credentials: 'include'
        });

        // البرمجة الوقائية: لو السيرفر بعت HTML بدل JSON (وده سبب Error الـ parse)
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
            const result = await response.json();
            if (response.ok) {
                alert('تم الحجز بنجاح!');
                window.location.href = '/user/main';
            } else {
                alert(result.message || 'حدث خطأ في الحجز');
            }
        } else {
            const text = await response.text(); // عشان تشوف السيرفر باعت إيه (غالباً صفحة خطأ)
            console.error("Server returned non-JSON:", text);
            alert('خطأ فني في السيرفر، راجع الكونسول');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('تعذر الاتصال بالسيرفر');
    }
});