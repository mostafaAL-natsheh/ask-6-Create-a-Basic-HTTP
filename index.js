"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var http = require("http");
var server = http.createServer(function (req, res) {
    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200;
    if (req.method === 'GET' && req.url === '/') {
        res.statusCode = 200;
        res.end(JSON.stringify({ message: 'Welcome to the server' }));
    }
    else if (req.method === 'GET' && req.url === '/about') {
        res.statusCode = 200;
        res.end(JSON.stringify({ message: 'This is the about route' }));
    }
    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'Not Found' }));
    }
});
server.listen(3000, function () {
    console.log('Server is running on port 3000');
});
