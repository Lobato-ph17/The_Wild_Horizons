import http from "node:http";

const PORT = 8000;

const server = http.createServer((req, res) => {
    
  if(req.url === '/api' && req.method === 'GET'){  
     res.write('Send some data \n')  
     res.write('wow \n') 
  }
  res.end("mostre algo");
});

server.listen(PORT, () => console.log("Fique de olho na porta e mostre isso"));
