import { ensureDatabaseReady, getPool } from "../src/lib/db";
import type { RowDataPacket } from "mysql2/promise";

async function main() {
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
