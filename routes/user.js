const express = require('express');
const router = express.Router();
const loginController = require('../API/controllers/controol_login');
const bookController = require('../API/controllers/booking');
const { is_user } = require('../API/middlewares/authMiddleware');
const db = require('../config/DataBase')
const Sequelize = require('sequelize');
const car = require('../models/car'); 

router.get("/booking/:id", bookController.getBookingPage);


router.get("/register", (req, res) => {
    res.render('user/add_acount');
});

router.get("/show_car", async (req, res) => {
    console.log("1. دخلت الـ Route بنجاح"); // عشان نتأكد إن المسار شغال
    try {
        console.log("2. بحاول أجيب البيانات من الداتا بيز...");
        const allCars = await car.findAll(); 
        
        console.log("3. البيانات وصلت، عدد العربيات:", allCars.length);
        res.render('user/show_car', { cars: allCars }); 

    } catch (error) {
        console.error("4. حصل أيرور في السيرفر:");
        console.error(error); 
        res.status(500).render('user/show_car', { cars: [] }); 
    }
});


router.get("/details_car/:id", async (req, res) => {
    try {
        const carId = req.params.id;
        const sql = "SELECT * FROM cars WHERE id = :id";

        const results = await db.query(sql, {
            replacements: { id: carId },
            type: Sequelize.QueryTypes.SELECT 
        });

        if (results && results.length > 0) {
            res.render('user/details_car', { car: results[0] });
        } else {
            res.status(404).send("يا هندسة العربية دي مش موجودة في الـ SQL");
        }
    } catch (err) {
        console.error("SQL Error:", err);
        res.status(500).send("حصل مشكلة في السيرفر وأنت بتجيب الديتلز");
    }
});



router.get("/main", (req, res) => {
    res.render('main');
});




router.get ("/status" , is_user,bookController.status)

router.post("/register", loginController.add_acount);

router.post("/booking/:id", is_user, bookController.booking);
  
router.get("/logout", is_user, loginController.logout);
  
module.exports = router;