const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Ana sayfa
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Veri kaydetme endpoint'i
app.post('/save', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'İsim ve e-posta gerekli' });
    }

    const data = `kullanici: ${name}; ${email}\n`;
    const filePath = path.join(__dirname, 'kullanici_verileri.txt');

    fs.appendFile(filePath, data, (err) => {
        if (err) {
            console.error('Dosya yazma hatası:', err);
            return res.status(500).json({ error: 'Veri kaydedilemedi' });
        }
        res.json({ message: 'Veri başarıyla kaydedildi' });
    });
});

// Kayıtlı verileri görüntüleme
app.get('/veriler', (req, res) => {
    const filePath = path.join(__dirname, 'kullanici_verileri.txt');
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.send('<h1>Kayıtlı Veriler</h1><p>Henüz veri yok.</p>');
        }
        res.send(`<h1>Kayıtlı Veriler</h1><pre>${data}</pre><a href="/">Ana Sayfa</a>`);
    });
});

app.listen(PORT, () => {
    console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor`);
});