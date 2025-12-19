const express = require('express');
const bodyParser = require('body-parser');

const app = express();   // ⬅️ WAJIB DI ATAS
const port = 3000;

// In-memory history
let history = [];

// ================= MIDDLEWARE =================
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

// ================= ROUTES =====================

// HOME
app.get('/', (req, res) => {
  res.render('home');
});

// PROSES (GET)
app.get('/proses', (req, res) => {
  res.render('proses');
});

// PROSES (POST) ✅ FIX
app.post('/proses', (req, res) => {
  const n = Number(req.body.n);
  const x = Number(req.body.x);

  if (!n || !x) {
    return res.send("Data tidak valid");
  }

  // Dummy probabilitas (sementara)
  let p = 0.95;
  let prob = Math.pow(p, n);

  const result = { n, x, prob: prob.toFixed(4) };

  history.push(result);

  res.render('result', { result });
});

// HISTORY
app.get('/history', (req, res) => {
  res.render('history', { history });
});

// ================= SERVER =====================
app.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`);
});
