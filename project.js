const express = require('express');
const app = express();
const userModel = require('./userSchema');

app.use(express.urlencoded({extended:true}));

app.set('view engine','ejs');

// Home Page
app.get("/",(req,res)=>{
    res.render("home");
})

//Create Route
app.get("/create",(req,res)=>{
    res.render("create");
})

// Creating Users & redirecting
app.post("/createUser", async (req,res)=>{
    const {no, name, gender} = req.body;
    await userModel.create({
        no:no,
        name:name,
        gender:gender
    });

    res.redirect("/");
})


// View Users
app.get("/users", async (req,res)=>{
    const allusers = await userModel.find();
    res.render("viewUser",{users:allusers});
})


// Delete Route
app.get("/delete",(req,res)=>{
    res.render("delete");
})

// Deleting a User
app.post("/deleteUser", async (req,res)=>{
    const sno = req.body.no;
    await userModel.findOneAndDelete({no:sno});
    res.redirect("/users");
})


// Deleting All Users
app.post("/deleteAll", async(req,res)=>{
    await userModel.deleteMany({});
    res.redirect("/");
})


app.listen(3000,()=>{
    console.log("Server is Live");
})
