const Book = require ("../../models/booking")
 const car =require("../../models/car");
const { is_admin, is_user } = require("../middlewares/authMiddleware");


// exports.booking تعديل الـ 
exports.booking = async (req, res) => {
    try {
          const { fullName, phone, address , carID } = req.body;

           const userId = req.session.user.id; 
           
           console.log("جاري حفظ الحجز لليوزر رقم:", userId);

        if (!req.session.user || !req.session.user.id) {
            return res.status(401).json({ message: "يجب تسجيل الدخول أولاً" });
        }

        await Book.create({
            carID: carID,
            fullName: fullName,  // البيانات الجديدة
            phone: phone,
            address: address,
            status: 'pending',
            userID: userId
        });

        // الرد بـ JSON عشان الـ fetch في الـ frontend يشتغل صح
        res.status(200).json({ message: "تم إرسال الطلب بنجاح" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "حدث خطأ أثناء الحجز" });
    }
}

exports.show_booking = async (req, res) => {
    try {
    
        const allBookings = await Book.findAll(); 
        res.render('admin/mange_booking', { booking: allBookings });
    } catch (err) {
        res.status(500).send("خطأ في عرض الحجوزات");
    }
};


exports.mange_booking = async (req, res) => {
    try {
        const { bookingId } = req.params;
        
        await Book.update(
            { status: 'approved' }, 
            { where: { id: bookingId } }
        );

        res.redirect("/admin/mange_Booking"); 
    } catch (err) {
        res.status(500).send("فشل في قبول الطلب");
    }
};



exports.getBookingPage = async (req, res) => {
    try {
        const carId = req.params.id; 

        const selectedCar = await car.findByPk(carId); 

        if (!selectedCar) {
            return res.status(404).send("عذراً، هذه السيارة غير موجودة في المعرض.");
        }

res.render('user/booking', {
    car: selectedCar
});

    } catch (err) {
        console.log(err);
        res.status(500).send("حدث خطأ أثناء جلب بيانات السيارة");
    }
};


exports.approve_booking = async (req,res) => {
    try{
       const approveID = req.params.id;
       await Book.update(
        {status : 'approved' },
        {where : { id : approveID}} 
       )

        res.redirect('/admin/mange_booking'); 
       }
    catch(err){
       console.log (err)
       res.status(500).send(err.message)
    }
}

exports.reject_booking =  async (req,res) => {
    try {
          const rejectId = req.params.id;
          await Book.update(
            { status : 'rejected'} ,
            {where : { id: rejectId} }
            )

          res.redirect('/admin/mange_booking');   
     }
    catch(err){
       console.log (err)
       res.status(500).send(err.message)
    }
}

exports.status = async (req,res) => {
    try{

          Book.belongsTo(car, { foreignKey: 'carId' })

        if (!req.session.user) {
            return res.redirect('/login'); // لو مش مسجل يروح لصفحة الدخول
        }
       
     const userID = req.session.user.id;

     const userBooking = await Book.findOne({
        where : { userID : req.session.user.id },
        include : [car],
        order: [['createdAt', 'DESC']]
     })

     if (!userBooking) {
            // لو مفيش حجز، ممكن توجهه لصفحة المعرض
            return res.redirect('/main');
        }

        res.render('user/status', { 
            user: req.session.user, 
            booking: userBooking 
        });

    }
    catch(err){
       console.log (err)
       res.status(500).send(err.message)
    }
}
