const http = require("http");
const url = require('url');
const qs = require('querystring')

const responder = (req,res,params)=>{
    res.writeHead(200,{"content-type":"text/html"})
    res.end(params);
}

let routes= {
    'GET' : {
        '/': (req,res)=>{
            responder(req,res,`Get Method /`)
        },
        '/home': (req,res)=>{
            responder(req,res,`Get Method /home`)
        }
    },
    'POST':{
        '/': (req,res)=>{
            responder(req,res,'Post Method /')
        },
        '/api/login': (req,res)=>{
            let body=''
            req.on('data',data=>{
                body += data;
            }            
        )
            req.on('end',()=>{
                let query = qs.parse(body);
                console.log(query.name ," ",query.age);
            })
            res.end()
        }
    }
}


let start = (req,res)=>{
    let urlobj = url.parse(req.url,true);
    routes[req.method][urlobj.pathname](req,res);
}

const server = http.createServer(start);

server.listen(3000,()=>{
    console.log("server is running at localhost 3000")
})