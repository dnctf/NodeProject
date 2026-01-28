const express = require('express');
const app = express();
const port = 3000;

// Ini route utama. Saat browser buka alamat utama, ini responnya.
app.get('/', (req, res) => {
  res.send('<h1>Berhasil!</h1><p>Ini adalah website dari server Node.js di Android saya.</p>');
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});