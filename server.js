const http = require('http');
const fs = require('fs');
const path = require('path');
const port = process.env.PORT || 8080;
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
  let p = decodeURIComponent(req.url.split('?')[0]);
  if(p==='/health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('ok');}
  if(p==='/') p='/index.html';
  const file = path.join(__dirname,'public',path.normalize(p));
  if(!file.startsWith(path.join(__dirname,'public'))){res.writeHead(403);return res.end('forbidden');}
  fs.readFile(file,(err,data)=>{
    if(err){res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});return res.end('<h1>404</h1>');}
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});
    res.end(data);
  });
}).listen(port,'0.0.0.0',()=>console.log('listening on '+port));
