const http = require("http");

let server = http.createServer((req,res)=>{
    res.end("hey! Guy!.. ")
})

server.listen(3000,()=>{
    console.log("server is running at port 3000");
});