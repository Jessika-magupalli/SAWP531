const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'data.sqlite3');
const db = new sqlite3.Database(dbPath);

function init() {
  db.serialize(() => {
    db.run(`PRAGMA foreign_keys = ON;`);
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password_hash TEXT
    )`);
    db.run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price REAL,
      stock INTEGER
    )`);
    db.run(`CREATE TABLE IF NOT EXISTS cart_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      product_id INTEGER,
      qty INTEGER,
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY(product_id) REFERENCES products(id) ON DELETE CASCADE
    )`);
    // seed products if empty
    db.get('SELECT COUNT(*) as c FROM products', (err,row) => {
      if(err) return;
      const existing = row.c || 0;
      if (existing < 20) {
        const stmt = db.prepare('INSERT INTO products (name, price, stock) VALUES (?, ?, ?)');
        const base = [
          ['Blue T-Shirt', 19.99, 12],
          ['Running Sneakers', 59.99, 6],
          ['Coffee Mug', 9.50, 30],
          ['Denim Jeans', 39.99, 10],
          ['Leather Belt', 14.99, 20],
          ['Baseball Cap', 12.99, 25],
          ['Sunglasses', 24.99, 15],
          ['Hoodie', 29.99, 8],
          ['Backpack', 34.99, 9],
          ['Water Bottle', 8.99, 40],
          ['Wireless Earbuds', 49.99, 7],
          ['Phone Case', 9.99, 50],
          ['Yoga Mat', 17.99, 18],
          ['Desk Lamp', 22.99, 11],
          ['Notebook', 4.99, 60],
          ['Gaming Mouse', 27.99, 13],
          ['Bluetooth Speaker', 44.99, 5],
          ['Chef Knife', 25.99, 14],
          ['Throw Pillow', 15.99, 16]
        ];
        const toInsert = base.slice(0, Math.max(0, 20 - existing));
        toInsert.forEach(([n,p,s]) => stmt.run(n,p,s));
        stmt.finalize();
      }
    });
  });
}

module.exports = { db, init };
