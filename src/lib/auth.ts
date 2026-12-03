import crypto from "crypto";
import { cookies } from "next/headers";
import type { RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool } from "./db";

export const ADMIN_COOKIE_NAME = "koller_admin_session";

export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: string;
}

export async function createAdminSession(adminUserId: number): Promise<string> {
  await ensureDatabaseReady();
  const pool = getPool();
  const token = crypto.randomBytes(48).toString("hex");
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  await pool.execute(
    `INSERT INTO admin_sessions (token, admin_user_id, expires_at) VALUES (?, ?, ?)`,
    [token, adminUserId, expiresAt]
  );
  return token;
}

export async function deleteAdminSession(token: string): Promise<void> {
  await ensureDatabaseReady();
  const pool = getPool();
  await pool.execute(`DELETE FROM admin_sessions WHERE token = ?`, [token]);
}

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  try {
    await ensureDatabaseReady();
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return null;

    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT u.id, u.email, u.name, u.role
       FROM admin_sessions s
       JOIN admin_users u ON u.id = s.admin_user_id
       WHERE s.token = ? AND s.expires_at > NOW()
       LIMIT 1`,
      [token]
    );
    if (!rows.length) return null;
    const row = rows[0];
    return {
      id: Number(row.id),
      email: String(row.email),
      name: String(row.name),
      role: String(row.role),
    };
  } catch {
    return null;
  }
}
