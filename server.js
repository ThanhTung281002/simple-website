// gọi các thư viện để sử dụng 
const express = require('express');
const sqlite3 = require('sqlite3').verbose();

// hiểu - chỉ là gán giá trị vào app thôi 
const app = express();
const PORT = 3000;

// middleware - phần này chưa hiểu lắm 
app.use(express.json());
app.use(express.static('public'));

// database - tạo đối tượng thôi - ni thì hiểu 
const db = new sqlite3.Database('database.db');
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT
  )
`);

// API nhận form -> hình như là xử lí khi FE gửi tới 
app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  db.run(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [name, email],
    () => res.json({ success: true })
  );
});

// API lấy dữ liệu -> hình như là gửi dữ liệu lấy từ database khi FE yêu cầu 
app.get('/api/users', (req, res) => {
  db.all('SELECT * FROM users', (err, rows) => {
    res.json(rows);
  });
});

// chạy server 
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
