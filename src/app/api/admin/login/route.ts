import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import type { RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool } from "@/lib/db";
import { ADMIN_COOKIE_NAME, createAdminSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    await ensureDatabaseReady();
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Zadajte prihlasovací e-mail a heslo." },
        { status: 400 }
      );
    }

    const pool = getPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, email, name, password_hash, role FROM admin_users WHERE LOWER(email) = ? LIMIT 1`,
      [email]
    );
    if (!rows.length) {
      return NextResponse.json(
        { error: "Nesprávny e-mail alebo heslo." },
        { status: 401 }
      );
    }

    const user = rows[0];
    const ok = await bcrypt.compare(password, String(user.password_hash));
    if (!ok) {
      return NextResponse.json(
        { error: "Nesprávny e-mail alebo heslo." },
        { status: 401 }
      );
    }

    const token = await createAdminSession(Number(user.id));
    const response = NextResponse.json({
      admin: {
        id: Number(user.id),
        email: String(user.email),
        name: String(user.name),
        role: String(user.role),
      },
    });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    console.error("POST /api/admin/login error:", err);
    return NextResponse.json(
      { error: "Prihlásenie zlyhalo." },
      { status: 500 }
    );
  }
}
