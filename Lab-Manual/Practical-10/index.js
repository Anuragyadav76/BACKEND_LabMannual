const http = require('http');
const url = require('url');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);

    console.log("Method:", req.method);
    console.log("URL:", req.url);
    console.log("Headers:", req.headers);
    console.log("Query:", parsedUrl.query);

    res.writeHead(200, { 'Content-Type': 'text/plain' });

    res.end("Request received successfully");
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});