cat > app.js <<'EOF'
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
        <html>
          <head><title>My DevOps Project</title></head>
          <body style="text-align:center; font-family:Arial; margin-top:100px;">
            <h1>Welcome to My DevOps Project!</h1>
            <h2>Application successfully deployed!</h2>
            <p>CI/CD Pipeline using Jenkins and Docker</p>
          </body>
        </html>
    `);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
EOF