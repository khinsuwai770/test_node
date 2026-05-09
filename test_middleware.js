const express = require("express");
const app = express();

app.use((req,res,next)=>{
    console.log("first middleware");
    next();
});

app.use((req,res,next)=>{
    console.log("second middleware");
    next();
});

app.get('/',(req,res)=>{
    console.log("Home Page");
});

app.listen(3000,()=>{
    console.log("server is running at port 3000")
});