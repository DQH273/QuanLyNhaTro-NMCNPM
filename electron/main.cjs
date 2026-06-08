const { app, BrowserWindow, ipcMain } = require("electron");

const path = require("path");

const db = require("./database.cjs");

const isDev = !app.isPackaged;

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
    },
  });

  if (isDev) {
    win.loadURL("http://localhost:5173");
  } else {
    win.loadFile(path.join(__dirname, "..", "dist", "index.html"));
  }
}

ipcMain.handle("rooms:getAll", async () => {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM rooms", [], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
});

ipcMain.handle("rooms:add", async (event, room) => {
  return new Promise((resolve, reject) => {
    db.run(
      `
      INSERT INTO rooms
      (
        room_code,
        room_name,
        price,
        status
      )
      VALUES (?, ?, ?, ?)
      `,
      [room.room_code, room.room_name, room.price, room.status],
      function (err) {
        if (err) {
          reject(err);
        } else {
          resolve({
            id: this.lastID,
          });
        }
      },
    );
  });
});

ipcMain.handle("rooms:delete", async (event, id) => {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM rooms WHERE id = ?", [id], function (err) {
      if (err) {
        reject(err);
      } else {
        resolve(true);
      }
    });
  });
});

app.whenReady().then(() => {
  createWindow();
});

ipcMain.handle("rooms:update", async (event, room) => {
  console.log("IPC UPDATE:", room);

  return new Promise((resolve, reject) => {
    db.run(
      `
      UPDATE rooms
      SET
        room_code = ?,
        room_name = ?,
        price = ?,
        status = ?
      WHERE id = ?
      `,
      [room.room_code, room.room_name, room.price, room.status, room.id],
      function (err) {
        if (err) {
          console.error("SQL ERROR:", err);
          reject(err);
        } else {
          console.log("Rows updated:", this.changes);
          resolve(true);
        }
      },
    );
  });
});

ipcMain.handle("tenants:getAll", async () => {
  return new Promise((resolve, reject) => {
    db.all(
      `
      SELECT
        tenants.*,
        rooms.room_code
      FROM tenants
      LEFT JOIN rooms
      ON tenants.room_id = rooms.id
      `,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      },
    );
  });
});

ipcMain.handle("tenants:add", async (event, tenant) => {
  return new Promise((resolve, reject) => {
    db.run(
      `
      INSERT INTO tenants
      (
        full_name,
        phone,
        cccd,
        address,
        room_id
      )
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        tenant.full_name,
        tenant.phone,
        tenant.cccd,
        tenant.address,
        tenant.room_id,
      ],
      function (err) {
        if (err) reject(err);
        else resolve(true);
      },
    );
  });
});

ipcMain.handle("tenants:update", async (event, tenant) => {
  return new Promise((resolve, reject) => {
    db.run(
      `
      UPDATE tenants
      SET
        full_name=?,
        phone=?,
        cccd=?,
        address=?,
        room_id=?
      WHERE id=?
      `,
      [
        tenant.full_name,
        tenant.phone,
        tenant.cccd,
        tenant.address,
        tenant.room_id,
        tenant.id,
      ],
      function (err) {
        if (err) reject(err);
        else resolve(true);
      },
    );
  });
});

ipcMain.handle("tenants:delete", async (event, id) => {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM tenants WHERE id=?", [id], function (err) {
      if (err) reject(err);
      else resolve(true);
    });
  });
});

ipcMain.handle("contracts:getAll", async () => {
  return new Promise((resolve, reject) => {
    db.all(
      `
      SELECT
    contracts.*,
    tenants.full_name,
    rooms.room_code,
    rooms.price

      FROM contracts

      LEFT JOIN tenants
      ON contracts.tenant_id = tenants.id

      LEFT JOIN rooms
      ON contracts.room_id = rooms.id
      `,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      },
    );
  });
});

ipcMain.handle("contracts:add", async (event, contract) => {
  return new Promise((resolve, reject) => {
    db.run(
      `
      INSERT INTO contracts
      (
        tenant_id,
        room_id,
        start_date,
        end_date,
        deposit
      )
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        contract.tenant_id,
        contract.room_id,
        contract.start_date,
        contract.end_date,
        contract.deposit,
      ],
      function (err) {
        if (err) {
          reject(err);
        } else {
          db.run(
            `
            UPDATE rooms
            SET status='Đang thuê'
            WHERE id=?
            `,
            [contract.room_id],
          );

          resolve(true);
        }
      },
    );
  });
});

ipcMain.handle("contracts:delete", async (event, contract) => {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM contracts WHERE id=?", [contract.id], function (err) {
      if (err) {
        reject(err);
      } else {
        db.run(
          `
            UPDATE rooms
            SET status='Trống'
            WHERE id=?
            `,
          [contract.room_id],
        );

        resolve(true);
      }
    });
  });
});

ipcMain.handle("invoices:getAll", async () => {
  return new Promise((resolve, reject) => {
    db.all(
      `
      SELECT
        invoices.*,
        tenants.full_name,
        rooms.room_code

      FROM invoices

      LEFT JOIN contracts
      ON invoices.contract_id = contracts.id

      LEFT JOIN tenants
      ON contracts.tenant_id = tenants.id

      LEFT JOIN rooms
      ON contracts.room_id = rooms.id
      `,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      },
    );
  });
});

ipcMain.handle("invoices:add", async (event, invoice) => {
  return new Promise((resolve, reject) => {
    db.get(
      `
      SELECT id
      FROM invoices
      WHERE contract_id = ?
      AND invoice_month = ?
      `,
      [invoice.contract_id, invoice.invoice_month],
      (err, row) => {
        if (err) {
          reject(err);
          return;
        }

        if (row) {
          reject(new Error("Hóa đơn tháng này đã tồn tại"));
          return;
        }

        db.run(
          `
          INSERT INTO invoices
          (
            contract_id,
            invoice_month,
            room_fee,

            electric_old,
            electric_new,
            electric_price,
            electric_fee,

            water_old,
            water_new,
            water_price,
            water_fee,

            other_fee,
            total_amount
          )
          VALUES
          (
            ?, ?, ?,
            ?, ?, ?, ?,
            ?, ?, ?, ?,
            ?, ?
          )
          `,
          [
            invoice.contract_id,
            invoice.invoice_month,
            invoice.room_fee,

            invoice.electric_old,
            invoice.electric_new,
            invoice.electric_price,
            invoice.electric_fee,

            invoice.water_old,
            invoice.water_new,
            invoice.water_price,
            invoice.water_fee,

            invoice.other_fee,
            invoice.total_amount,
          ],
          function (err) {
            if (err) {
              reject(err);
            } else {
              resolve(true);
            }
          },
        );
      },
    );
  });
});

ipcMain.handle("invoices:delete", async (event, id) => {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM invoices WHERE id=?", [id], function (err) {
      if (err) reject(err);
      else resolve(true);
    });
  });
});

ipcMain.handle("invoices:paid", async (event, { id, paymentMethod }) => {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM invoices WHERE id = ?", [id], (err, invoice) => {
      if (err) {
        reject(err);
        return;
      }

      db.run(
        `
          UPDATE invoices
          SET status='Đã thanh toán'
          WHERE id=?
          `,
        [id],
        function (err) {
          if (err) {
            reject(err);
            return;
          }

          db.run(
            `
              INSERT INTO payments
(
  invoice_id,
  amount,
  payment_date,
  payment_method
)
VALUES (?, ?, date('now'), ?)
              `,
            [id, invoice.total_amount, paymentMethod],
            function (err) {
              if (err) reject(err);
              else resolve(true);
            },
          );
        },
      );
    });
  });
});

ipcMain.handle("invoices:getLastByContract", async (event, contractId) => {
  return new Promise((resolve, reject) => {
    db.get(
      `
        SELECT *
        FROM invoices
        WHERE contract_id = ?
        ORDER BY id DESC
        LIMIT 1
        `,
      [contractId],
      (err, row) => {
        if (err) reject(err);
        else resolve(row);
      },
    );
  });
});

ipcMain.handle("settings:get", async () => {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM settings LIMIT 1", [], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
});

ipcMain.handle("settings:update", async (event, settings) => {
  return new Promise((resolve, reject) => {
    db.run(
      `
        UPDATE settings
        SET
        electric_price=?,
        water_price=?,
        other_fee=?
        WHERE id=?
        `,
      [settings.electric_price, settings.water_price],
      function (err) {
        if (err) reject(err);
        else resolve(true);
      },
    );
  });
});

ipcMain.handle("dashboard:stats", async () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      const stats = {};

      db.get("SELECT COUNT(*) AS totalRooms FROM rooms", [], (err, row) => {
        stats.totalRooms = row.totalRooms;

        db.get(
          "SELECT COUNT(*) AS rentedRooms FROM rooms WHERE status='Đang thuê'",
          [],
          (err, row) => {
            stats.rentedRooms = row.rentedRooms;

            db.get(
              "SELECT COUNT(*) AS emptyRooms FROM rooms WHERE status='Trống'",
              [],
              (err, row) => {
                stats.emptyRooms = row.emptyRooms;

                db.get(
                  "SELECT COUNT(*) AS totalTenants FROM tenants",
                  [],
                  (err, row) => {
                    stats.totalTenants = row.totalTenants;

                    db.get(
                      "SELECT COUNT(*) AS totalContracts FROM contracts",
                      [],
                      (err, row) => {
                        stats.totalContracts = row.totalContracts;

                        db.get(
                          `
                            SELECT COUNT(*) AS unpaidInvoices
                            FROM invoices
                            WHERE status='Chưa thanh toán'
                            `,
                          [],
                          (err, row) => {
                            stats.unpaidInvoices = row.unpaidInvoices;

                            resolve(stats);
                          },
                        );
                      },
                    );
                  },
                );
              },
            );
          },
        );
      });
    });
  });
});

ipcMain.handle("payments:getAll", async () => {
  return new Promise((resolve, reject) => {
    db.all(
      `
      SELECT
    p.*,
    r.room_code,
    t.full_name
FROM payments p
JOIN invoices i ON p.invoice_id = i.id
JOIN contracts c ON i.contract_id = c.id
JOIN rooms r ON c.room_id = r.id
JOIN tenants t ON c.tenant_id = t.id
ORDER BY p.id DESC
      `,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      },
    );
  });
});

ipcMain.handle("reports:revenueByMonth", async () => {
  return new Promise((resolve, reject) => {
    db.all(
      `
      SELECT
        invoice_month,
        SUM(total_amount) AS revenue
      FROM invoices
      WHERE status='Đã thanh toán'
      GROUP BY invoice_month
      ORDER BY invoice_month
      `,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      },
    );
  });
});

ipcMain.handle("reports:unpaidInvoices", async () => {
  return new Promise((resolve, reject) => {
    db.all(
      `
      SELECT
        invoices.*,
        tenants.full_name,
        rooms.room_code
      FROM invoices

      JOIN contracts
        ON invoices.contract_id = contracts.id

      JOIN tenants
        ON contracts.tenant_id = tenants.id

      JOIN rooms
        ON contracts.room_id = rooms.id

      WHERE invoices.status='Chưa thanh toán'
      `,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      },
    );
  });
});

ipcMain.handle("reports:emptyRooms", async () => {
  return new Promise((resolve, reject) => {
    db.all(
      `
      SELECT *
      FROM rooms
      WHERE status='Trống'
      `,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      },
    );
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
