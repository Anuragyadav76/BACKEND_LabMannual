const http = require('http');
const url = require('url');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;

    // Request Details Print
    console.log("Method:", req.method);
    console.log("URL:", req.url);
    console.log("Headers:", req.headers);
    console.log("Query:", parsedUrl.query);

    switch (path) {
        case '/home':
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end("Welcome to Home Page");
            break;

        case '/login':
            if (req.method === 'POST') {
                res.writeHead(200);
                res.end(" Login Successful (POST)");
            } else {
                res.writeHead(200);
                res.end(" Login Page (GET)");
            }
            break;

        case '/data':
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                name: "Anurag",
                role: "er"
            }));
            break;

        default:
            res.writeHead(404);
            res.end(" Page Not Found");
    }

});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});