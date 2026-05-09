const http = require("http");
const url = require("url");

let routes = {
    GET : {
        "/" : (req,res,urlObj)=>{
            res.writeHead(200,{"content-type":"text/html"});

            res.end(`Method get and path / with name is ${urlObj.query.name} and age is ${urlObj.query.age}`)},
        "/home" : (req,res,urlObj)=>{
            res.writeHead(200,{"content-type":"text/html"});
            res.end(`Method get and path /home with name is ${urlObj.query.name} and age is ${urlObj.query.age}`)},
    },
    POST : {
        '/' : (req,res,urlObj)=>{
            res.writeHead(200,{"content-type":"text/html"});
            res.end("Method post and path /")},
        '/home' : (req,res,urlObj)=>{
            res.writeHead(200,{"content-type":"text/html"});
            res.end("Method post and path /home")}
    },
    NA : (req,res,urlObj)=>{
        res.writeHead(404,{"content-type":"text/html"});
        res.end("File Not Found!");
    }
}

let start = (req,res)=>{
    let urlObj = url.parse(req.url,true);
    let resolveRoute = routes[req.method][urlObj.pathname];
    
    if (resolveRoute != null && resolveRoute != undefined){
        resolveRoute(req,res,urlObj);
    }
    else{
       res.end("404 File Not found");
    }
};

let server = http.createServer(start);

server.listen(3000,()=>{
    console.log("server is running at port 3000")
});

