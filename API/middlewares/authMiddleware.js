exports.is_user = (req, res, next) => {
    // التعديل هنا: بنختبر وجود كائن user بالكامل
    if (req.session && req.session.user) {
        next(); // لو موجود، عدي وروح لصفحة الجرس
    } else {
        // لو مش موجود، ارميه على صفحة اللوجن
        res.redirect('/user/login'); 
    }
};

exports.is_admin = (req, res, next) => {
    // نفس الكلام للأدمن
    if (req.session && req.session.admin) {
        next();
    } else {
        res.redirect('/user/login');
    }
}