//(Place files: index.html, style.css, script.js in same folder)

const http = require("http");
const fs = require("fs").promises;
const path = require("path");

const mimes = { 
    ".html": "text/html", 
    ".css": "text/css", 
    ".js": "text/javascript" 
};

const server = http.createServer(async (req, res) => {
    const file = path.join(__dirname, req.url === "/" ? "index.html" : req.url);
    try {
        const data = await fs.readFile(file);
        res.writeHead(200, { "Content-Type": mimes[path.extname(file)] || "text/plain" });
        res.end(data);
    } catch {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 File Not Found");
    }
});

server.listen(3000, () => {
    console.log(`Server running at http://localhost:3000`);
});