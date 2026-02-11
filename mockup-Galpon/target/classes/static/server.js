const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const BASE_DIR = __dirname;

const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf'
};

const server = http.createServer((req, res) => {
    console.log(`${new Date().toLocaleTimeString()} - ${req.method} ${req.url}`);

    let filePath = req.url === '/' ? '/index.html' : req.url;

    // Remover query strings
    filePath = filePath.split('?')[0];

    const fullPath = path.join(BASE_DIR, filePath);
    const ext = path.extname(fullPath).toLowerCase();
    const contentType = mimeTypes[ext] || 'application/octet-stream';

    fs.readFile(fullPath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                // Archivo no encontrado - servir index.html para SPA
                fs.readFile(path.join(BASE_DIR, 'index.html'), (err2, indexContent) => {
                    if (err2) {
                        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                        res.end('<h1>404 - Archivo no encontrado</h1>');
                    } else {
                        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                        res.end(indexContent);
                    }
                });
            } else {
                res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end('<h1>500 - Error del servidor</h1>');
            }
        } else {
            res.writeHead(200, {
                'Content-Type': contentType,
                'Cache-Control': 'no-cache'
            });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log('');
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║                                                            ║');
    console.log('║   🐾  EL GALPÓN - Sistema de Inventario                    ║');
    console.log('║                                                            ║');
    console.log('║   ✅ Servidor iniciado correctamente                       ║');
    console.log('║                                                            ║');
    console.log(`║   🌐 URL: http://localhost:${PORT}                            ║`);
    console.log('║                                                            ║');
    console.log('║   📁 Sirviendo desde: /src/main/resources/static           ║');
    console.log('║                                                            ║');
    console.log('║   💡 Presiona Ctrl+C para detener el servidor              ║');
    console.log('║                                                            ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log('');
});

// Manejo de cierre limpio
process.on('SIGINT', () => {
    console.log('\n\n👋 Servidor detenido. ¡Hasta pronto!');
    process.exit();
});

