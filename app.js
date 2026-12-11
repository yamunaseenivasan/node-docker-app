const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
        <h1>Welcome to My Docker Application!</h1>
        <h2>Cloud Engineering Project</h2>
        <p>Powered by Node.js</p>
        <p>Developed by Yamuna Devi</p>
    `);
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000');
});