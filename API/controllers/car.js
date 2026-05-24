
 const car =require("../../models/car")

exports.add_car= async (req,res) => {
    try{
         const {brand,price,stock,image,model}=req.body;

         await car.create({brand,price,stock,image,model})

         res.redirect("/admin/mange_car")


    }

    catch(err){
             res.status(500).send("يوجد خطا في تسجيل العربية"+err)
    }
}

exports.edit_car=async(req,res) => {
    try{
        const {id}=req.params;
        const {brand,price,stock,image,model}=req.body;
        await car.update (
            {brand,price,stock,image,model},
            { where : {id : id} }

        )
         res.redirect("/admin/DashBoard")
    }
    catch(err){
        res.status(500).send("يوجد خطا في تسجيل العربية"+err)
       
    }
}

exports.delete_car =async (req,res) =>{
    try{
        const {id}=req.params;
        await car.destroy ({where : {id : id}});
        res.redirect("/admin/mange_car")

    }
    catch(err){
     res.status(500).send("يوجد خطا في تسجيل العربية"+ err)
    }
}



// في ملف routes/user.js
exports.getCarDetails = async (req, res) => {
    try {
        const carId = req.params.id;
        const car = await Car.findByPk(carId); 

        if (!car) {
            return res.status(404).send('العربية مش موجودة');
        }

        // السطر ده هو "مربط الفرس" - لازم تبعت car هنا
        res.render('user/details_car', { car: car }); 
    } catch (error) {
        res.status(500).send(error.message);
    }
};