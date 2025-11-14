const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Health check endpoint
    if (pathname === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            status: 'OK',
            app: process.env.APP_NAME || 'Unknown',
            timestamp: new Date().toISOString()
        }));
        return;
    }

    // API endpoints
    if (pathname === '/api/info') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            message: `Hello from ${process.env.APP_NAME || 'Node.js App'}`,
            server: process.env.APP_NAME,
            port: 3000,
            timestamp: new Date().toISOString(),
            clientIP: req.headers['x-real-ip'] || req.connection.remoteAddress
        }));
        return;
    }

    if (pathname === '/api/users') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify([
            { id: 1, name: 'John Doe', email: 'john@example.com', servedBy: process.env.APP_NAME },
            { id: 2, name: 'Jane Smith', email: 'jane@example.com', servedBy: process.env.APP_NAME },
            { id: 3, name: 'Bob Johnson', email: 'bob@example.com', servedBy: process.env.APP_NAME }
        ]));
        return;
    }

    // Serve static files
    if (pathname === '/' || pathname === '/index.html') {
        fs.readFile('./index.html', (err, data) => {
            if (err) {
                res.writeHead(404);
                res.end('File not found');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
        return;
    }

    // Serve images
    if (pathname.startsWith('/images/')) {
        const imagePath = path.join(__dirname, pathname);
        fs.readFile(imagePath, (err, data) => {
            if (err) {
                res.writeHead(404);
                res.end('Image not found');
                return;
            }
            const ext = path.extname(pathname).toLowerCase();
            const contentType = {
                '.jpg': 'image/jpeg',
                '.jpeg': 'image/jpeg',
                '.png': 'image/png',
                '.gif': 'image/gif',
                '.svg': 'image/svg+xml'
            }[ext] || 'application/octet-stream';
            
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        });
        return;
    }

    // 404 for unknown routes
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 ${process.env.APP_NAME || 'Node.js App'} running on port ${PORT}`);
    console.log(`📍 Health: http://localhost:${PORT}/health`);
    console.log(`📍 API: http://localhost:${PORT}/api/info`);
});