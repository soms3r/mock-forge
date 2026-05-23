import { randomUUID } from 'crypto';
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import { generateResource } from './generator.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SCHEMA_PATH = join(process.cwd(), 'schema.json');

const app = express();
app.use(cors());
app.use(express.json());

if (!existsSync(SCHEMA_PATH)) {
  console.error('schema.json not found in project root.');
  process.exit(1);
}

const schema = JSON.parse(readFileSync(SCHEMA_PATH, 'utf-8'));
const schemas = Array.isArray(schema) ? schema : [schema];

const store = {};

for (const s of schemas) {
  const { resource, records } = generateResource(s);
  store[resource] = records;

  const base = `/api/${resource}`;

  app.get(base, (_req, res) => {
    res.json(store[resource]);
  });

  app.get(`${base}/:id`, (req, res) => {
    const record = store[resource].find(r => String(r.id) === req.params.id);
    if (!record) return res.status(404).json({ error: 'Not found' });
    res.json(record);
  });

  app.post(base, (req, res) => {
    const record = { id: randomUUID(), ...req.body };
    store[resource].push(record);
    res.status(201).json(record);
  });

  app.put(`${base}/:id`, (req, res) => {
    const idx = store[resource].findIndex(r => String(r.id) === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Not found' });
    store[resource][idx] = { ...store[resource][idx], ...req.body };
    res.json(store[resource][idx]);
  });

  app.delete(`${base}/:id`, (req, res) => {
    const idx = store[resource].findIndex(r => String(r.id) === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Not found' });
    const [deleted] = store[resource].splice(idx, 1);
    res.json(deleted);
  });
}

const PORT = 5050;
app.listen(PORT, () => {
  console.log(`Mock Forge running on http://localhost:${PORT}`);
  for (const resource of Object.keys(store)) {
    console.log(`  → http://localhost:${PORT}/api/${resource}`);
  }
});
