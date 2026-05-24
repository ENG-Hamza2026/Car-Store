const express = require('express');
const admin = require("../../models/admin")
const user = require("../../models/user")
const {Op} = require("sequelize")

exports.login = async(req,res) => {
    try{
        const { email , password } = req.body;
         
        const foundUser = await user.findOne({ where: { email: email } })


        if (!foundUser){
            return res.send("لا يوجد حساب بهذا الايمل والرقم")
        }

        if (foundUser.password != password){
            return res.send ("كلمة المرور خطا")
        }

req.session.user = { id: foundUser.id, name: foundUser.name }; // تأكد من استخدام foundUser وليس user

req.session.save((err) => {
    if (err) {
        console.log("Session Save Error:", err);
        return res.status(500).json({ message: "خطأ في حفظ الجلسة" });
    }
    // ابعت رد JSON فقط، والفرونت إند هو اللي هيوجه المستخدم
    return res.status(200).json({ message: "تم تسجيل الدخول بنجاح" });
});

// احذف السطر ده تماماً: res.render('/user/main')
    }
catch(err) {
    console.log("Error Details:", err); // هيطبعلك في الـ Terminal العيب فين بالظبط
    res.status(500).send("حدث خطأ: " + err.message);
}

}
exports.add_login = async(req,res,next) => {
    try{
const {indintfire , password } = req.body;
         
        const foundAdmin = await admin.findOne({
            where: {
                [Op.or]: [
                    {email : indintfire},
                    {phone : indintfire}
                ]
            }
        })

        if (!foundAdmin){
            return res.send("لا يوجد حساب بهذا الايمل والرقم")
        }

        if (foundAdmin.password != password){
            return res.send ("كلمة المرور خطا")
        }

        req.session.admin=foundAdmin;
        return res.redirect('/admin/Dashboard');
    }
catch(err){
    res.status(500).send(err)

    }
}

exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.send("مشكلة في تسجيل الخروج");
        }
        res.redirect('/user/main'); 
    });
};


exports.add_acount = async (req,res) => {
    try{
        const {name,email,password,phone,adress} =req.body;
           await user.create({name,email,password,phone,adress})
           res.redirect("/user/main")
    }

    catch(err){
         res.status(500).send(err)
    }
}