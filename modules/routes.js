const http=require('http')

//routing
const server =http.createServer((req,res)=>{
    if(req.url==='/')
    {
        res.writeHead(200,{'content-type':'text/html'});
res.write('<html>');
res.write('<head><title>Home</title></head>');
res.write('<body>WELCOME TO HOME PAGE</body>');
res.write('</html>');
res.end();
    }
    else if(req.url==='/About')
    {
        res.writeHead(200,{'content-type':'text/html'});
res.write('<html>');
res.write('<head><title>About</title></head>');
res.write('<body>WELCOME TO ABOUT PAGE</body>');
res.write('</html>');
res.end();
    } 
    else if(req.url==='/Contact')
    {
        res.writeHead(200,{'content-type':'text/plain'});
        res.end("CONTACT PAGE");
        res.end();
    }
    else
        
    {
        res.writeHead(404,{'content-type':'text/html'});
        res.end('<h1>Page not found</h1>')
    }
    });

    server.listen(4000,()=>{
        console.log("server runningat http://localhost:4000");
    });
