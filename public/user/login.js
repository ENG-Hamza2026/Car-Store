document.addEventListener('DOMContentLoaded', () => {
   
    const loginForm = document.getElementById('loginForm'); 
    const loginBtn = document.querySelector('.btn-login');

    if (!loginForm) {
        console.error("لم يتم العثور على الفورم! تأكد من وجود id='login-form'");
    }
    
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 

            const originalBtnText = loginBtn.innerText;
            loginBtn.innerText = 'جاري التحقق...';
            loginBtn.disabled = true;

            const formData = new FormData(loginForm);
            const data = Object.fromEntries(formData.entries());

            try {
                const response = await fetch('/user/login', { 
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data),
                    credentials: 'include' // السطر ده مهم جداً عشان السيشن تثبت
                });

                const result = await response.json();

                if (response.ok) {
                    // أول ما اللوجن ينجح، هنحولك لصفحة المين
                    window.location.href = '/user/main'; 
                } else {
                    alert('خطأ: ' + (result.message || 'بيانات الدخول غير صحيحة'));
                    loginBtn.innerText = originalBtnText;
                    loginBtn.disabled = false;
                }

            } catch (error) {
                console.error('حدث خطأ:', error);
                alert('عذراً، حدث خطأ في السيرفر.');
                loginBtn.innerText = originalBtnText;
                loginBtn.disabled = false;
            }
        });
    }
);
