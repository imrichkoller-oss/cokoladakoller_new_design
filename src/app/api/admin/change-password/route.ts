import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import type { RowDataPacket } from "mysql2/promise";
import { ADMIN_COOKIE_NAME, getCurrentAdmin } from "@/lib/auth";
import { ensureDatabaseReady, getPool } from "@/lib/db";

export async function POST(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }

  try {
    await ensureDatabaseReady();
    const body = await request.json();
    const currentPassword = String(body.current_password || "");
    const newPassword = String(body.new_password || "");
    const confirmPassword = String(body.confirm_password || "");

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { error: "Vyplňte aktuálne aj nové heslo." },
        { status: 400 }
      );
    }
    if (newPassword.length < 10) {
      return NextResponse.json(
        { error: "Nové heslo musí mať aspoň 10 znakov." },
        { status: 400 }
      );
    }
    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        { error: "Nové heslo a potvrdenie hesla sa nezhodujú." },
        { status: 400 }
      );
    }
    if (newPassword === currentPassword) {
      return NextResponse.json(
        { error: "Nové heslo musí byť odlišné od aktuálneho." },
        { status: 400 }
      );
    }

    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, password_hash FROM admin_users WHERE id = ? LIMIT 1`,
      [admin.id]
    );
    if (!rows.length) {
      return NextResponse.json({ error: "Účet nebol nájdený." }, { status: 404 });
    }

    const valid = await bcrypt.compare(currentPassword, String(rows[0].password_hash));
    if (!valid) {
      return NextResponse.json(
        { error: "Aktuálne heslo nie je správne." },
        { status: 400 }
      );
    }

    const newHash = await bcrypt.hash(newPassword, 12);
    await pool.execute(`UPDATE admin_users SET password_hash = ? WHERE id = ?`, [
      newHash,
      admin.id,
    ]);

    // Zneplatniť všetky ostatné prihlásenia okrem aktuálnej session
    const cookieStore = await cookies();
    const currentToken = cookieStore.get(ADMIN_COOKIE_NAME)?.value || "";
    if (currentToken) {
      await pool.execute(
        `DELETE FROM admin_sessions WHERE admin_user_id = ? AND token != ?`,
        [admin.id, currentToken]
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Heslo bolo úspešne zmenené a ostatné prihlásenia boli odhlásené.",
    });
  } catch (err) {
    console.error("POST /api/admin/change-password error:", err);
    return NextResponse.json(
      { error: "Heslo sa nepodarilo zmeniť." },
      { status: 500 }
    );
  }
}
