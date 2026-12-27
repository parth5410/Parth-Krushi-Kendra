import { Router } from 'express';
import path from 'node:path';
import fs from 'node:fs';

export function createWebRoutes(clientDistPath) {
  const router = Router();
  const indexHtml = path.join(clientDistPath, 'index.html');

  const serveSpa = (_req, res) => {
    if (fs.existsSync(indexHtml)) {
      return res.sendFile(indexHtml);
    }
    return res.status(200).send(
      '<!doctype html><html lang="mr"><head><meta charset="utf-8"><title>Parth Krushi Kendra API</title></head>' +
        '<body style="font-family:sans-serif;padding:2rem;background:#F7FBF1;color:#00450D">' +
        '<h1>मे. पार्थ कृषी केंद्र (Parth Krushi Kendra) — Backend Running</h1>' +
        '<p>API endpoints are active at <code>/api/home</code>, <code>/api/products</code>, <code>/api/contact</code>, and <code>/api/inquiries</code>.</p>' +
        '<p>Run <code>npm run build</code> from the project root to serve the built React frontend here.</p>' +
        '</body></html>'
    );
  };

  router.get(['/', '/products', '/products/:slug', '/schedule', '/contact'], serveSpa);
  router.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    return serveSpa(req, res);
  });

  return router;
}
