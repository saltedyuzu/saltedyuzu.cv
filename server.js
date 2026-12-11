const http=require('http'),fs=require('fs'),path=require('path');
const port=process.env.PORT||3000;
const page=fs.readFileSync(path.join(__dirname,'index.html'));
http.createServer((req,res)=>{
  if(req.url==='/healthz'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true,service:'saltedyuzu.cv'}));}
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});res.end(page);
}).listen(port,'0.0.0.0',()=>console.log('listening on '+port));
