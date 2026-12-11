import fs from "node:fs";
import path from "node:path";
import { ensureDatabaseReady, getPool } from "../src/lib/db";
import type { RowDataPacket } from "mysql2/promise";

function loadEnvFiles() {
  for (const name of [".env.local", ".env"]) {
    const filePath = path.join(process.cwd(), name);
    if (!fs.existsSync(filePath)) continue;
    for (const rawLine of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eq = line.indexOf("=");
      if (eq <= 0) continue;
      const key = line.slice(0, eq).trim();
      let val = line.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  }
}

async function main() {
  loadEnvFiles();
  console.log("Inicializujem a napĺňam MariaDB/MySQL databázu Čokoláda Koller...");
  await ensureDatabaseReady();
  const pool = getPool();
  const [[cats]] = await pool.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM categories");
  const [[prods]] = await pool.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM products");
  const [[ships]] = await pool.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM shipping_methods");
  const [[pays]] = await pool.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM payment_methods");
  const [[orders]] = await pool.query<RowDataPacket[]>("SELECT COUNT(*) AS c FROM orders");
  console.log(
    `Hotovo! Kategórie: ${cats.c}, Produkty: ${prods.c}, Doprava: ${ships.c}, Platby: ${pays.c}, Objednávky: ${orders.c}`
  );
  await pool.end();
}

main().catch((err) => {
  console.error("Chyba pri inicializácii databázy:", err);
  process.exit(1);
});
