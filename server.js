const http = require('http');
const fs = require('fs');
const path = require('path');

// Helper to get MIME type
const getMimeType = (filePath) => {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case '.html': return 'text/html';
    case '.htm': return 'text/html';
    case '.js': return 'application/javascript';
    case '.css': return 'text/css';
    case '.json': return 'application/json';
    case '.png': return 'image/png';
    case '.jpg': return 'image/jpeg';
    case '.jpeg': return 'image/jpeg';
    case '.gif': return 'image/gif';
    case '.svg': return 'image/svg+xml';
    case '.ico': return 'image/x-icon';
    default: return 'application/octet-stream';
  }
};

// Create server
const server = http.createServer((req, res) => {
  // Map URL to file path
  let urlPath = req.url === '/' ? '/index.html' : req.url;
  // Resolve path safely within project directory
  const fullPath = path.join(__dirname, urlPath);
  const normalizedPath = path.normalize(fullPath);
  const isSafe = normalizedPath.startsWith(path.resolve(__dirname));
  if (!isSafe) {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<!DOCTYPE html><html><head><title>404</title></head><body><h1>404 Not Found</h1></body></html>');
    return;
  }

  fs.readFile(normalizedPath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<!DOCTYPE html><html><head><title>404</title></head><body><h1>404 Not Found</h1></body></html>');
    } else {
      const contentType = getMimeType(normalizedPath);
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

// Start server
const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});