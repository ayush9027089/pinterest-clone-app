var express = require('express');
var router = express.Router();
const userModel = require("./users");
const passport = require("passport");
const localStrategy = require('passport-local');
const upload = require('./multer'); // Import the Multer middleware setup


passport.use(new localStrategy(userModel.authenticate()));


router.get('/', function(req, res, next) {
  res.render('index',{nav : false});
});

router.get('/login', function(req, res, next) {
  res.render('',{nav : false});
});
router.post('/fileupload',isLoggedIn, upload.single('image'), async (req, res) => {
  // Access the uploaded file via req.file
  const user = await userModel.findOne({username:req.session.passport.user});
  user.profileImage = req.file.filename;
  await user.save();
  res.redirect("/profile")
});


router.get('/register', function(req, res, next) {
  res.render('register',{nav:false});
});

router.get("/profile",isLoggedIn, async function (req, res, next) {
  const user = await userModel.findOne({
    username:req.session.passport.user
  });
  res.render("profile",{user,nav:true});
});

router.post("/register", function (req, res) {
  const { fullname, username, email , contact } = req.body;
  const userData = new userModel({ username, email, fullname ,contact });

  userModel.register(userData,req.body.password).then(function(){
    passport.authenticate("local")(req,res,function(){
      res.redirect('/profile');
    })
  })
});

router.post("/login", passport.authenticate("local",{
  successRedirect:"/profile",
  failureRedirect:"/login",
}),function (req, res) {});



router.get("/logout",function(req,res,next){
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/');
  });
})

function isLoggedIn(req,res,next){
  if(req.isAuthenticated()) return next();

  res.redirect('/login');
}

module.exports = router;
