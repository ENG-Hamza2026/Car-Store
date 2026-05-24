document.addEventListener('DOMContentLoaded', () => {
    console.log("صفحة التفاصيل جاهزة يا حمزة.");

    // تأثير Zoom خفيف على صورة العربية عند الهوفر
    const carImg = document.querySelector('.main-car-img');
    if (carImg) {
        carImg.addEventListener('mouseover', () => {
            carImg.style.transform = "scale(1.05)";
            carImg.style.transition = "0.5s";
        });
        carImg.addEventListener('mouseout', () => {
            carImg.style.transform = "scale(1)";
        });
    }
});