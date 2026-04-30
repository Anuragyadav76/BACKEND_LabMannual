const http = require('http');
const fs = require('fs');

const PORT = 5000;

const server = http.createServer((req, res) => {

    if (req.url === '/') {

        fs.readFile('index.html', (err, data) => {

            if (err) {
                res.writeHead(500);
                res.end("Error loading file");
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }

        });

    } else {
        res.writeHead(404);
        res.end("Page Not Found");
    }

});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});