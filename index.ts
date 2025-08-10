import * as http from 'http';
import { IncomingMessage, ServerResponse } from 'http';
const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200;
    if (req.method === 'GET' && req.url === '/') {
        res.statusCode = 200;
    res.end(JSON.stringify({ message: 'Welcome to the server' }));
} else if (req.method === 'GET' && req.url === '/about') {
    res.statusCode = 200;
    res.end(JSON.stringify({ message: 'This is the about route' }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});
server.listen(3000, () => {
  console.log('Server is running on port 3000');
});
