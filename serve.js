const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const port = process.env.PORT || 5500;
const root = process.cwd();
const mime = {
  '.html':'text/html', '.css':'text/css', '.js':'application/javascript', '.json':'application/json',
  '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml', '.ico':'image/x-icon'
};

const server = http.createServer((req,res)=>{
  const parsed = url.parse(req.url);
  let pathname = decodeURIComponent(parsed.pathname);
  if (pathname === '/') pathname = '/index.html';
  const filePath = path.join(root, pathname);
  fs.stat(filePath, (err, stats) => {
    if(err) { res.statusCode = 404; res.end('Not found'); return; }
    if (stats.isDirectory()) {
      const index = path.join(filePath, 'index.html');
      if (fs.existsSync(index)) {
        serveFile(index,res);
      } else { res.statusCode=404; res.end('Not found'); }
    } else {
      serveFile(filePath,res);
    }
  });
});

function serveFile(fp, res){
  fs.readFile(fp, (err, data)=>{
    if(err){ res.statusCode=500; res.end('Server error'); return; }
    const ext = path.extname(fp).toLowerCase();
    res.setHeader('Content-Type', mime[ext] || 'application/octet-stream');
    res.end(data);
  });
}

server.listen(port, ()=>console.log(`Serving ${root} at http://localhost:${port}`));
