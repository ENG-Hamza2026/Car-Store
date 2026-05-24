const express = require('express');
const app = express();
const path = require('path');
const session = require('express-session');
const sequelize = require('./config/DataBase');

app.use(express.json()); 
app.use(express.urlencoded({ extended: false }));


app.use(session({
  secret: 'my-secret-key',
  resave: false, // لا يعيد حفظ السيشن لو مفيش تغيير
  saveUninitialized: false, // لا يحفظ سيشن فارغة (دي صح عندك)
  cookie: { 
    secure: false, // خلها false لأنك مش شغال HTTPS (مهم جداً للـ Localhost)
    httpOnly: true, // أمان أكتر عشان الـ JS بتاع الفرونت إند ميوصلش للكوكي
    maxAge: 3600000 
  }
}));

const admin = require('./models/admin');
const booking = require('./models/booking');
const car = require('./models/car');
const user = require('./models/user');
 

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public'))); 





const adminRoutes = require('./routes/admin'); 
const userRoutes = require('./routes/user');
const loginRoutes = require('./routes/login');


app.get('/' , (req,res) =>{
   res.redirect("/user/main")
})

app.use('/admin', adminRoutes); 
app.use('/user', userRoutes);  // تأكد إن دي مكتوب فيها /user مش /
app.use('/', loginRoutes);


const port = process.env.PORT || 3000;

sequelize.sync({ alter: true }) 
    .then(() => {
        console.log('✅ Database & All Tables synced successfully!');
        app.listen(port, () => {
            console.log(`🚀 Server is running on http://localhost:${port}`);
        });
    })
    .catch(err => {
        console.error('❌ Unable to connect to the database:', err);
    });