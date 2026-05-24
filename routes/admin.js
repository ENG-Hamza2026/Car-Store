
const express = require('express');
const router = express.Router();
const mangeBook = require('../API/controllers/booking');
const carController = require('../API/controllers/car');
const { is_admin } = require('../API/middlewares/authMiddleware');
const cars = require('../models/car'); 
const booking =require('../models/booking')
const profile = require('../models/admin')
const bookController = require('../API/controllers/booking');
const { Op, QueryTypes } = require('sequelize');
const sequelize = booking.sequelize;

router.get("/DashBoard",is_admin, async (req, res) => {
    try {
      
        const salesResult = await booking.sequelize.query(
            "SELECT GetTotalSales() AS total ;" ,
            { type:QueryTypes.SELECT}
        ) 
       const totalSales = Math.round(salesResult[0].total || 0);
        const totalBookings = await booking.count ({
            where : {
                status:'approved'
            }
        }); 
        const totalCars = await cars.count({
            where: {
                stock :{
                    [Op.gt]:0
                }
            }
        })   
        
        const latestBookings = await booking.sequelize.query(`
         SELECT * FROM v_manage_bookings 
         ORDER BY createdAt DESC
         LIMIT 5;
        `, { type: QueryTypes.SELECT });
        
       res.render('admin/Dashboard', {
        successfulOrders: totalBookings, 
        totalSales: totalSales,
        availableCars: totalCars,
        reservations: latestBookings 
});
    } catch (err) {
        res.status(500).send(err.message);
    }
});

router.get("/add_car",is_admin,(req,res) => {
       res.render('admin/add_car')
})


router.get("/edit_car/:id", is_admin,async (req, res) => {
    try {
        const carId = req.params.id;

 
        const carData = await cars.findByPk(carId); 

        if (!carData) {
            return res.status(404).send("السيارة غير موجودة في قاعدة البيانات");
        }

        res.render('admin/edit_car', { car : carData }); 

    } catch (err) {
        // لو السيرفر دخل هنا، هيطبع الخطأ اللي أنت شفته في الصورة
        console.error(err);
        res.status(500).send("خطأ في السيرفر: " + err.message);
    }
});

router.get("/mange_car",is_admin, async(req,res) => {
       try{
       const Allcar = await cars.findAll()
       res.setHeader('Content-Type', 'text/html');
       res.render('admin/mange_car',{ cars : Allcar })
       }
catch (err) {
        console.error(err); 
        res.status(500).send("حدث خطأ في السيرفر: " + err.message);

}
});

router.get( "/mange_booking" ,is_admin, async(req,res) => {
       try{
         const ALLbooking = await sequelize.query(`
            SELECT 
                b.id AS id,
                b.fullName AS fullName,
                b.status AS status,
                b.createdAt AS createdAt,
                CONCAT(c.brand, ' ', c.model) AS car_name
            FROM car_store.bookings b
            LEFT JOIN car_store.cars c ON b.carID = c.id
            ORDER BY b.createdAt DESC;
        `, { type: QueryTypes.SELECT });
       res.render('admin/mange_Booking',{bookings:ALLbooking})
       }
       catch(err){
              console.error(err);
               res.status(500).send(err.message)
       }
})

router.get("/profile", is_admin,async(req,res) => {
       try{
          const adminData = await profile.findOne();
          if (!adminData) {
            return res.status(404).send("لم يتم العثور على بيانات المدير في الجدول.");
        }
       res.render('admin/profile',{ admin : adminData})
       }
       catch(err){
              console.error(err);
               res.status(500).send(err.message)
}
})



router.post("/booking/approve/:id", is_admin , bookController.approve_booking);

router.post("/booking/reject/:id", is_admin, bookController.reject_booking);

router.post("/add_car", is_admin, carController.add_car);

router.post("/edit_car/:id", is_admin, carController.edit_car);

router.post("/delete_car/:id", is_admin, carController.delete_car);

router.post("/booking/:id", is_admin, mangeBook.mange_booking);

router.post("/booking/:id", is_admin, mangeBook.show_booking);


module.exports=router;