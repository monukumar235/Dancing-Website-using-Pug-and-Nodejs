

const express = require('express');
const path = require('path');
const port =8000;

const app = express();


app.use("/static",express.static('static')); 
app.use(express.urlencoded());

app.set('view engine','pug');
app.set('views',path.join(__dirname,'views'));

app.get("/",(req,res)=>{
    console.log(req.body)
    const params = {};
    res.status(200).render("home",params);
});
app.get("/contact",(req,res)=>{
    console.log(req.body)
    const params = {};
    res.status(200).render("contact",params);
});

app.listen(port,()=>{
    console.log(`Server Started at port ${port}`);
});