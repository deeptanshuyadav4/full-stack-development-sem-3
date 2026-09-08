import http from 'http';

const userdata = [
    { id: 1, name: 'Om', email: 'omyadav@gmail.com' },
    { id: 2, name: 'Deeptanshu', email: 'deeptanshu@gmail.com' }
];

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    if (url === '/msg' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Welcome to the message page');
    }

    else if (url === '/sys' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('This is system information');
    }

    else if (url === '/data' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.statusCode = 200;
        res.end(JSON.stringify(userdata));
    }


    else if (url === '/create' && method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const newdata = JSON.parse(body);
            const newuserdata = {id: newdata.id , name: newdata.name, email: newdata.email}  
            userdata.push(newuserdata);
            
            res.end("User added successfully");
        });
    }

    
    
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
    }
});

server.listen(3000, () => {
    console.log('Server is running on port 3000');
});