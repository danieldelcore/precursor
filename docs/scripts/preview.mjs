import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { base } from './site-ui.mjs';

const root = resolve('docs/dist');
const port = Number(process.env.PORT ?? 4173);
const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.xml': 'application/xml',
};

createServer(async (request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    if (pathname === '/') {
        response.writeHead(302, { Location: base }).end();
        return;
    }

    try {
        if (!pathname.startsWith(base))
            throw new Error('Outside the docs path');
        const relative = decodeURIComponent(pathname.slice(base.length));
        const file = resolve(
            root,
            relative.endsWith('/') || relative === ''
                ? relative + 'index.html'
                : relative,
        );
        if (!file.startsWith(root + sep) || !(await stat(file)).isFile())
            throw new Error('File not found');
        response.writeHead(200, {
            'Content-Type': types[extname(file)] ?? 'application/octet-stream',
        });
        createReadStream(file).pipe(response);
    } catch {
        response.writeHead(404).end('Not found');
    }
}).listen(port, '127.0.0.1', () =>
    console.log('Documentation: http://127.0.0.1:' + port + base),
);
