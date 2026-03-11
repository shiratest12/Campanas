require('dotenv').config();
const express = require('express');
const mysql   = require('mysql2/promise');
const cors    = require('cors');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Sirve el HTML desde la carpeta /public
app.use(express.static(path.join(__dirname, 'public')));

// ── CONEXIÓN A MYSQL ──────────────────────────────────────────────────────────
const pool = mysql.createPool({
  host    : process.env.DB_HOST,
  port    : process.env.DB_PORT,
  user    : process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

// Verifica conexión al arrancar
pool.getConnection()
  .then(conn => {
    console.log('✅ Conectado a MySQL');
    conn.release();
  })
  .catch(err => console.error('❌ Error MySQL:', err.message));

// ── RUTAS API ─────────────────────────────────────────────────────────────────

// GET todas las campañas
app.get('/api/campanas', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM campanas ORDER BY correo, id'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET una campaña por id
app.get('/api/campanas/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM campanas WHERE id = ?', [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'No encontrada' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST crear campaña
app.post('/api/campanas', async (req, res) => {
  const { correo, campana, estado = 'sin', nota = '' } = req.body;
  if (!correo || !campana) {
    return res.status(400).json({ error: 'correo y campana son obligatorios' });
  }
  try {
    const [result] = await pool.query(
      'INSERT INTO campanas (correo, campana, estado, nota, archived) VALUES (?, ?, ?, ?, 0)',
      [correo.trim(), campana.trim(), estado, nota.trim()]
    );
    const [rows] = await pool.query('SELECT * FROM campanas WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT actualizar campaña completa
app.put('/api/campanas/:id', async (req, res) => {
  const { correo, campana, estado, nota, archived } = req.body;
  try {
    await pool.query(
      'UPDATE campanas SET correo=?, campana=?, estado=?, nota=?, archived=? WHERE id=?',
      [correo, campana, estado, nota, archived ? 1 : 0, req.params.id]
    );
    const [rows] = await pool.query('SELECT * FROM campanas WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH actualizar solo estado
app.patch('/api/campanas/:id/estado', async (req, res) => {
  const { estado } = req.body;
  try {
    await pool.query('UPDATE campanas SET estado=? WHERE id=?', [estado, req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH actualizar solo nota
app.patch('/api/campanas/:id/nota', async (req, res) => {
  const { nota } = req.body;
  try {
    await pool.query('UPDATE campanas SET nota=? WHERE id=?', [nota, req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH archivar / restaurar
app.patch('/api/campanas/:id/archivar', async (req, res) => {
  const { archived } = req.body;
  try {
    await pool.query('UPDATE campanas SET archived=? WHERE id=?', [archived ? 1 : 0, req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE eliminar campaña
app.delete('/api/campanas/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM campanas WHERE id=?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cualquier otra ruta → sirve el index.html (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
