const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = 8080;
const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.jpeg': 'image/jpeg',
    '.jpg': 'image/jpeg',
    '.png': 'image/png',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    // Decodificar la URL para soportar espacios y caracteres especiales
    let decodedUrl;
    try {
        decodedUrl = decodeURIComponent(req.url);
    } catch (e) {
        decodedUrl = req.url;
    }

    // Normalizar ruta para evitar directory traversal
    let safePath = path.normalize(decodedUrl).replace(/^(\.\.[\/\\])+/, '');
    if (safePath === '\\' || safePath === '/') {
        safePath = '/index.html';
    }

    const filePath = path.join(__dirname, safePath);
    const ext = path.extname(filePath).toLowerCase();
    
    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('404 Recurso no encontrado');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end(`Error interno del servidor: ${err.code}`);
            }
        } else {
            res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    const url = `http://localhost:${PORT}`;
    console.log('====================================================');
    console.log('       SERVIDOR DE SAN VALENTÍN INICIADO            ');
    console.log('====================================================');
    console.log(`Dirección local: ${url}`);
    console.log('Presione Ctrl + C en esta ventana para cerrar el servidor.');
    console.log('====================================================');
    
    // Abrir automáticamente el navegador predeterminado
    const startCmd = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
    exec(`${startCmd} ${url}`);
});
