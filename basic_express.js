const express = require('express');
const app = express();

app.get('/',(req,res)=>{
    res.send("Home Page...")
});

app.get('/about',(req,res)=>{
    res.send("About Page...")
});

app.get('/contact',(req,res)=>{
    res.send("contact page ...")
});


app.listen(3000,()=>{
    console.log("server is running at port 3000")
});