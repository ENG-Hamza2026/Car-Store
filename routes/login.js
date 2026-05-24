
const express = require('express');
const router = express.Router();
const loginController = require('../API/controllers/controol_login');

router.get("/add_login",(req,res) => {
       res.render('admin/add_login')
})

router.get("/user/login" , (req,res) =>{
       res.render('user/login')
})

router.get('/logout', loginController.logout);


router.post('/user/login', loginController.login);


router.post('/add_login', loginController.add_login);

module.exports=router;