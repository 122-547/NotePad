const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const FILE_PATH = path.join(__dirname, 'note.txt');

// Настройка для обработки JSON и статических файлов
app.use(express.json());
app.use(express.static(__dirname));

// Маршрут для получения текущего текста
app.get('/api/text', (req, res) => {
    fs.readFile(FILE_PATH, 'utf8', (err, data) => {
        if (err) {
            // Если файла нет, возвращаем пустую строку
            return res.json({ text: '' });
        }
        res.json({ text: data });
    });
});

// Маршрут для сохранения текста
app.post('/api/text', (req, res) => {
    const newText = req.body.text || '';
    fs.writeFile(FILE_PATH, newText, 'utf8', (err) => {
        if (err) {
            return res.status(500).json({ error: 'Ошибка записи' });
        }
        res.json({ success: true });
    });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});