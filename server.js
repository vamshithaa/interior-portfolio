const http = require('http');
const fs = require('fs');
const path = require('path');

/**
 * NOTE: To implement real backend email sending (without mailto: redirect):
 * 1. Install nodemailer: `npm install nodemailer`
 * 2. Add a POST route to handle /send-email
 * 3. Use your SMTP credentials (e.g., Gmail App Password)
 */

const PORT = 8080;
const DIR = __dirname;

const MIME = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.mp4': 'video/mp4'
};

http.createServer((req, res) => {
    // Basic routing
    let url = req.url === '/' ? '/index.html' : req.url;
    const filePath = path.join(DIR, url);
    const ext = path.extname(filePath);
    const mime = MIME[ext] || 'application/octet-stream';

    // Serve static files
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end('Not found');
            return;
        }
        res.writeHead(200, { 'Content-Type': mime });
        res.end(data);
    });
}).listen(PORT, () => {
    console.log('Server running at http://localhost:' + PORT);
    console.log('Contact form is currently using mailto: redirection.');
});
