// ===== 1. Import thư viện =====
require('dotenv').config();
const express = require('express');
const { MongoClient } = require('mongodb');

// ===== 2. Khởi tạo app =====
const app = express();
const PORT = 3000;

// ===== 3. MongoDB config =====
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

let db;              // database object
let usersCollection; // collection object

// ===== 4. Middleware =====
app.use(express.json());
app.use(express.static('public'));

// ===== 5. Kết nối MongoDB khi server khởi động =====
async function connectDB() {
  await client.connect();
  db = client.db("simple_website");
  usersCollection = db.collection("users");

  console.log("MongoDB connected");
}

// ===== 6. API: nhận dữ liệu từ FE và lưu vào MongoDB =====
app.post('/api/users', async (req, res) => {
  try {
    const { name, email } = req.body;

    const result = await usersCollection.insertOne({
      name,
      email,
      createdAt: new Date()
    });

    res.json({
      success: true,
      insertedId: result.insertedId
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

// ===== 7. API: lấy dữ liệu từ MongoDB =====
app.get('/api/users', async (req, res) => {
  try {
    const users = await usersCollection.find().toArray();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json([]);
  }
});

// ===== 8. Chạy server (sau khi DB đã connect) =====
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});
