const http = require("http");
const url = require("url");

let server = http.createServer((req,res)=>{
    let urlobj = url.parse(req.url,true);
    let name = urlobj.query.name;
    let age = urlobj.query.age;
    console.log(`name is ${urlobj.query.name} age is ${urlobj.query.age}`);
});

server.listen(3000,()=>{
    console.log("server is running at port 3000");
})