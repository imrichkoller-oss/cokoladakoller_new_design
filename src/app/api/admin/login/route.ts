import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import type { RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool } from "@/lib/db";
import { ADMIN_COOKIE_NAME, createAdminSession } from "@/lib/auth";
import { checkRateLimit, getClientIp, resetRateLimit } from "@/lib/rate-limit";

const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minút
const MAX_FAILED_ATTEMPTS = 5;

export async function POST(request: NextRequest) {
  try {
    await ensureDatabaseReady();
    const ip = getClientIp(request);
    const ipKey = `admin_login:ip:${ip}`;

    // Najprv skontroluj limit bez spotrebovania (spotrebujeme až pri neúspešnom pokuse)
    const ipCheck = checkRateLimit(ipKey, MAX_FAILED_ATTEMPTS, LOGIN_WINDOW_MS, false);
    if (!ipCheck.allowed) {
      return NextResponse.json(
        {
          error: `Príliš veľa neúspešných pokusov o prihlásenie. Skúste to znova o ${Math.ceil(
            ipCheck.retryAfterSec / 60
          )} min.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(ipCheck.retryAfterSec) },
        }
      );
    }

    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Zadajte prihlasovací e-mail a heslo." },
        { status: 400 }
      );
    }

    const emailKey = `admin_login:email:${email}`;
    const emailCheck = checkRateLimit(emailKey, MAX_FAILED_ATTEMPTS, LOGIN_WINDOW_MS, false);
    if (!emailCheck.allowed) {
      return NextResponse.json(
        {
          error: `Účet je dočasne uzamknutý po viacerých chybných pokusoch. Skúste znova o ${Math.ceil(
            emailCheck.retryAfterSec / 60
          )} min.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(emailCheck.retryAfterSec) },
        }
      );
    }

    const pool = getPool();
    // Priebežne prečistiť expirované sessions
    await pool.execute(`DELETE FROM admin_sessions WHERE expires_at <= NOW()`);

    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, email, name, password_hash, role FROM admin_users WHERE LOWER(email) = ? LIMIT 1`,
      [email]
    );
    if (!rows.length) {
      checkRateLimit(ipKey, MAX_FAILED_ATTEMPTS, LOGIN_WINDOW_MS, true);
      checkRateLimit(emailKey, MAX_FAILED_ATTEMPTS, LOGIN_WINDOW_MS, true);
      return NextResponse.json(
        { error: "Nesprávny e-mail alebo heslo." },
        { status: 401 }
      );
    }

    const user = rows[0];
    const ok = await bcrypt.compare(password, String(user.password_hash));
    if (!ok) {
      checkRateLimit(ipKey, MAX_FAILED_ATTEMPTS, LOGIN_WINDOW_MS, true);
      checkRateLimit(emailKey, MAX_FAILED_ATTEMPTS, LOGIN_WINDOW_MS, true);
      return NextResponse.json(
        { error: "Nesprávny e-mail alebo heslo." },
        { status: 401 }
      );
    }

    // Úspešné prihlásenie — vynulovať počítadlo neúspešných pokusov
    resetRateLimit(ipKey);
    resetRateLimit(emailKey);

    const token = await createAdminSession(Number(user.id));
    const isHttps =
      request.headers.get("x-forwarded-proto") === "https" ||
      request.url.startsWith("https://");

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
      secure: process.env.NODE_ENV === "production" && isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    console.error("POST /api/admin/login error:", err);
    return NextResponse.json({ error: "Prihlásenie zlyhalo." }, { status: 500 });
  }
}
