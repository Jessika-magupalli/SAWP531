let users = [];
let products = [];
let cart_items = [];
let idCounters = { users: 1, products: 1, cart_items: 1 };

function seed() {
  if (products.length < 20) {
    const base = [
      ['Blue T-Shirt', 19.99, 12],
      ['Running Sneakers', 59.99, 6],
      ['Coffee Mug', 9.5, 30],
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
    const needed = 20 - products.length;
    base.slice(0, Math.max(0, needed)).forEach(([name, price, stock]) => {
      products.push({ id: idCounters.products++, name, price, stock });
    });
  }
}

function init() {
  seed();
}

const db = {
  run(sql, params, cb) {
    try {
      if (sql.startsWith('INSERT INTO users')) {
        const [username, password_hash] = params;
        if (users.find(u => u.username === username)) {
          const err = new Error('exists');
          if (cb) cb(err);
          return;
        }
        const id = idCounters.users++;
        users.push({ id, username, password_hash });
        this.lastID = id;
        if (cb) cb(null);
        return;
      }
      if (sql.startsWith('INSERT INTO products')) {
        const [name, price, stock] = params;
        const id = idCounters.products++;
        products.push({ id, name, price, stock });
        this.lastID = id;
        if (cb) cb(null);
        return;
      }
      if (sql.startsWith('UPDATE products SET stock = stock -')) {
        const [qty, id] = params;
        const p = products.find(p => p.id === id);
        if (p) p.stock -= qty;
        if (cb) cb(null);
        return;
      }
      if (sql.startsWith('UPDATE products SET stock = stock +')) {
        const [qty, id] = params;
        const p = products.find(p => p.id === id);
        if (p) p.stock += qty;
        if (cb) cb(null);
        return;
      }
      if (sql.startsWith('UPDATE cart_items SET qty = qty +')) {
        const [qty, id] = params;
        const ci = cart_items.find(c => c.id === id);
        if (ci) ci.qty += qty;
        if (cb) cb(null);
        return;
      }
      if (sql.startsWith('INSERT INTO cart_items')) {
        const [user_id, product_id, qty] = params;
        const id = idCounters.cart_items++;
        cart_items.push({ id, user_id, product_id, qty });
        this.lastID = id;
        if (cb) cb(null);
        return;
      }
      if (sql.startsWith('DELETE FROM cart_items WHERE user_id =')) {
        const [user_id] = params;
        cart_items = cart_items.filter(c => c.user_id !== user_id);
        if (cb) cb(null);
        return;
      }
      if (cb) cb(null);
    } catch (e) {
      if (cb) cb(e);
    }
  },
  get(sql, params, cb) {
    try {
      if (sql.startsWith('SELECT COUNT(*) as c FROM products')) {
        cb(null, { c: products.length });
        return;
      }
      if (sql.startsWith('SELECT id, username, password_hash FROM users WHERE username =')) {
        const [username] = params;
        const u = users.find(u => u.username === username);
        cb(null, u ? { id: u.id, username: u.username, password_hash: u.password_hash } : undefined);
        return;
      }
      if (sql.startsWith('SELECT stock FROM products WHERE id =')) {
        const [id] = params;
        const p = products.find(p => p.id === id);
        cb(null, p ? { stock: p.stock } : undefined);
        return;
      }
      if (sql.startsWith('SELECT id, qty FROM cart_items WHERE user_id =')) {
        const [user_id, product_id] = params;
        const ci = cart_items.find(c => c.user_id === user_id && c.product_id === product_id);
        cb(null, ci ? { id: ci.id, qty: ci.qty } : undefined);
        return;
      }
      if (sql.startsWith('SELECT id, name, price, stock FROM products WHERE id =')) {
        const [id] = params;
        const p = products.find(p => p.id === id);
        cb(null, p ? { id: p.id, name: p.name, price: p.price, stock: p.stock } : undefined);
        return;
      }
      cb(null, undefined);
    } catch (e) {
      cb(e);
    }
  },
  all(sql, params, cb) {
    try {
      if (sql.startsWith('SELECT id, name, price, stock FROM products')) {
        cb(null, products.map(p => ({ id: p.id, name: p.name, price: p.price, stock: p.stock })));
        return;
      }
      if (sql.includes('FROM cart_items ci JOIN products p')) {
        const [user_id] = params;
        const rows = cart_items
          .filter(c => c.user_id === user_id)
          .map(ci => {
            const p = products.find(pp => pp.id === ci.product_id) || { name: '', price: 0 };
            return { id: ci.id, productId: ci.product_id, qty: ci.qty, name: p.name, price: p.price };
          });
        cb(null, rows);
        return;
      }
      if (sql.startsWith('SELECT product_id, qty FROM cart_items WHERE user_id =')) {
        const [user_id] = params;
        const rows = cart_items
          .filter(c => c.user_id === user_id)
          .map(c => ({ product_id: c.product_id, qty: c.qty }));
        cb(null, rows);
        return;
      }
      cb(null, []);
    } catch (e) {
      cb(e);
    }
  }
};

module.exports = { db, init };
