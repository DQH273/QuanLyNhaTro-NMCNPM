const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("nhatro.db", (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("Đã kết nối SQLite");
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS rooms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      room_code TEXT UNIQUE,
      room_name TEXT,
      price REAL,
      status TEXT
    )
  `);

  db.run(`
CREATE TABLE IF NOT EXISTS tenants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    phone TEXT,
    cccd TEXT,
    address TEXT,
    room_id INTEGER,
    FOREIGN KEY(room_id) REFERENCES rooms(id)
)
`);

  db.run(`
CREATE TABLE IF NOT EXISTS contracts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    tenant_id INTEGER NOT NULL,
    room_id INTEGER NOT NULL,

    start_date TEXT,
    end_date TEXT,

    deposit REAL DEFAULT 0,

    FOREIGN KEY(tenant_id) REFERENCES tenants(id),
    FOREIGN KEY(room_id) REFERENCES rooms(id)
)
`);

  db.run(`
CREATE TABLE IF NOT EXISTS invoices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    contract_id INTEGER,

    invoice_month TEXT,

    room_fee REAL,

    electric_old REAL,
    electric_new REAL,
    electric_price REAL,
    electric_fee REAL,

    water_old REAL,
    water_new REAL,
    water_price REAL,
    water_fee REAL,

    other_fee REAL,

    total_amount REAL,

    status TEXT DEFAULT 'Chưa thanh toán'
)
`);

  db.run(`
CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    invoice_id INTEGER,

    amount REAL,

    payment_date TEXT,

    payment_method TEXT,

    FOREIGN KEY(invoice_id) REFERENCES invoices(id)
)
`);

  db.run(`
CREATE TABLE IF NOT EXISTS settings(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    electric_price REAL,
    water_price REAL,
    other_fee REAL
)
`);

  db.get("SELECT * FROM settings LIMIT 1", [], (err, row) => {
    if (!row) {
      db.run(
        `
      INSERT INTO settings
      (
        electric_price,
        water_price,
        other_fee
      )
      VALUES (?, ?, ?)
      `,
        [3500, 35000, 100000],
      );
    }
  });
});
module.exports = db;
