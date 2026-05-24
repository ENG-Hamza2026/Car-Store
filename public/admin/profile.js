document.addEventListener('DOMContentLoaded', () => {
    console.log("%c [Hamza Store Admin]: ملف المدير جاهز للعرض ", "color: #00d4ff; font-weight: bold;");

    // تأثير خفيف عند مرور الماوس على صورة المدير
    const avatar = document.querySelector('.admin-avatar');
    if (avatar) {
        avatar.addEventListener('mouseover', () => {
            avatar.style.transform = "rotate(5deg) scale(1.1)";
            avatar.style.transition = "0.4s";
        });
        avatar.addEventListener('mouseout', () => {
            avatar.style.transform = "rotate(0deg) scale(1)";
        });
    }

    // رسالة ترحيب في الكونسول
    const adminName = document.querySelector('.admin-name').innerText;
    console.log(`أهلاً بك يا ${adminName}، نتمنى لك يوماً سعيداً في إدارة متجرك.`);
});