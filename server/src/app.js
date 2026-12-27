import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import apiRoutes from './routes/apiRoutes.js';
import { createWebRoutes } from './routes/webRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const clientDistPath = path.resolve(__dirname, '../../client/dist');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API MVC Routes
app.use('/api', apiRoutes);

// Static React build assets when built
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
}

// SPA Web Routes (/, /products, /products/:slug, /contact)
app.use('/', createWebRoutes(clientDistPath));

// 404 handler for unknown API routes
app.use('/api/*', (_req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found.' });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error('[Server Error]', err);
  res.status(500).json({ success: false, message: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`Parth Krushi Kendra server running at http://localhost:${PORT}`);
});
