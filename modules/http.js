const http = require('http');
const port = 8080;
const server = http.createServer((req, res) =>{
    if(req.url ==='/home'){
        res.writeHead(200, {"Content-Type": "text/html"});
        res.end("<h1>HOME PAGE</>")
    }
    if(req.url === '/users'){
        const users = [
            {
                name: 'Taina Costa',
                email: 'taina@Jura.com',
            }
            ,
            {
                name: 'Mel Maia',
                email: 'melissa@mel.com',
            }
        ];
        res.writeHead(200, {'content-type': 'application/json'});
        res.end(JSON.stringify(users));
    }
});

server.listen(port, () => console.log(`Rodando na porta ${port}!`));