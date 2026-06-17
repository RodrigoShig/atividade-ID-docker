const http = require('http');
const fs = require('fs');
const path = require('path');

function getLocalIsoString() {
    const date = new Date();
    const tzo = -date.getTimezoneOffset();
    const dif = tzo >= 0 ? '+' : '-';
    
    const pad = (num) => (num < 10 ? '0' : '') + num;

    return date.getFullYear() +
        '-' + pad(date.getMonth() + 1) +
        '-' + pad(date.getDate()) +
        'T' + pad(date.getHours()) +
        ':' + pad(date.getMinutes()) +
        ':' + pad(date.getSeconds()) +
        dif + pad(Math.floor(Math.abs(tzo) / 60)) +
        ':' + pad(Math.abs(tzo) % 60);
}

const port = 3000;

const server = http.createServer((req, res) => {
    const timeData = { timedate: getLocalIsoString() };
    const filePath = path.join(__dirname, 'data.json');

    fs.writeFile(filePath, JSON.stringify(timeData, null, 2), (err) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Erro interno do servidor ao gravar o arquivo.');
            return;
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(timeData, null, 2));
    });
});

server.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});