const http = require("http")

let http = require('http');
http.createServer(function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.write("<h1 style='color:red'>hello node !</h1>\n");
  res.end();
}).listen(3000);