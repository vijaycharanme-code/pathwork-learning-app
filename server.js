import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import csvParser from 'csv-parser';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// ─── Helper: read CSV and return promise of rows ───
function readCSV() {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(path.join(__dirname, 'data', 'courses.csv'))
      .pipe(csvParser())
      .on('data', (row) => results.push(row))
      .on('end', () => resolve(results))
      .on('error', reject);
  });
}

// ─── GET /api/courses ───
// Returns all courses, optionally filtered by ?category=
app.get('/api/courses', async (req, res) => {
  try {
    let courses = await readCSV();
    const { category } = req.query;
    if (category && category !== 'All') {
      courses = courses.filter(
        (c) => c.category.toLowerCase() === category.toLowerCase()
      );
    }
    res.json(courses);
  } catch (err) {
    console.error('Error reading CSV:', err);
    res.status(500).json({ error: 'Failed to load courses' });
  }
});

// ─── GET /api/courses/:id ───
// Returns a single course by id
app.get('/api/courses/:id', async (req, res) => {
  try {
    const courses = await readCSV();
    const course = courses.find((c) => c.id === req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (err) {
    console.error('Error reading CSV:', err);
    res.status(500).json({ error: 'Failed to load course' });
  }
});

// ─── GET /api/categories ───
// Returns unique category list
app.get('/api/categories', async (_req, res) => {
  try {
    const courses = await readCSV();
    const cats = [...new Set(courses.map((c) => c.category))];
    res.json(['All', ...cats]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load categories' });
  }
});

// ─── Serve static build in production ───
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`\n  🚀  Pathwork API running → http://localhost:${PORT}\n`);
});
