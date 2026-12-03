"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Truck,
  Tag,
  Settings,
  LogOut,
  ExternalLink,
  Lock,
} from "lucide-react";
import { AdminProductsTab } from "@/components/admin/AdminProductsTab";
import { AdminOrdersTab } from "@/components/admin/AdminOrdersTab";
import { AdminLogisticsTab } from "@/components/admin/AdminLogisticsTab";
import {
  AdminCouponsTab,
  AdminSettingsTab,
} from "@/components/admin/AdminCouponsSettingsTab";
import type { Order } from "@/lib/types";
import { formatDateSk, formatPrice, ORDER_STATUS_META } from "@/lib/format";

type TabKey = "dashboard" | "products" | "orders" | "logistics" | "coupons" | "settings";

interface AdminSessionUser {
  id: number;
  email: string;
  name: string;
  role: string;
}

interface DashboardStats {
  total_orders: number;
  new_orders: number;
  active_orders: number;
  total_revenue: number;
  unpaid_revenue: number;
  total_products: number;
  active_products: number;
  low_stock_products: number;
}

export default function AdminPage() {
  const [admin, setAdmin] = useState<AdminSessionUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [activeTab, setActiveTab] = useState<TabKey>("dashboard");
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);

  // Login form
  const [email, setEmail] = useState("admin@cokoladakoller.sk");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard data
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);

  const loadDashboard = async () => {
    const res = await fetch("/api/admin/dashboard");
    if (res.ok) {
      const data = await res.json();
      setStats(data.stats);
      setRecentOrders(data.recentOrders || []);
    }
  };

  useEffect(() => {
    fetch("/api/admin/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.admin) {
          setAdmin(data.admin);
          loadDashboard();
        }
      })
      .finally(() => setChecking(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Prihlásenie zlyhalo.");
        return;
      }
      setAdmin(data.admin);
      await loadDashboard();
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAdmin(null);
    setPassword("");
  };

  if (checking) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--cocoa-950)", color: "var(--gold-300)" }}>
        Overujem prihlásenie...
      </div>
    );
  }

  if (!admin) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "radial-gradient(circle at top, #2a1a12 0%, #120b07 72%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <div
          style={{
            width: "min(440px, 100%)",
            background: "var(--ivory-card)",
            border: "1px solid var(--line-dark)",
            padding: "42px 36px",
            boxShadow: "var(--shadow-dark)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div
              style={{
                width: 48,
                height: 48,
                margin: "0 auto 14px",
                borderRadius: "50%",
                background: "var(--cocoa-900)",
                color: "var(--gold-300)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Lock size={20} />
            </div>
            <div className="eyebrow eyebrow-center" style={{ marginBottom: 6 }}>
              Čokoláda Koller
            </div>
            <h1 className="font-serif" style={{ fontSize: "2.1rem", color: "var(--cocoa-900)" }}>
              Administrácia e-shopu
            </h1>
          </div>

          {loginError && <div className="alert alert-danger">{loginError}</div>}

          <form onSubmit={handleLogin} style={{ display: "grid", gap: 16 }}>
            <div className="form-field">
              <label className="form-label" htmlFor="admin-email">
                E-mail
              </label>
              <input
                id="admin-email"
                type="email"
                required
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="admin-password">
                Heslo
              </label>
              <input
                id="admin-password"
                type="password"
                required
                className="input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              id="admin-login-submit"
              type="submit"
              className="btn btn-gold"
              style={{ width: "100%", marginTop: 8 }}
              disabled={loggingIn}
            >
              {loggingIn ? "Prihlasujem..." : "Prihlásiť sa"}
            </button>
          </form>

          <div
            style={{
              marginTop: 22,
              paddingTop: 18,
              borderTop: "1px solid var(--line-light)",
              fontSize: "0.78rem",
              color: "var(--ink-500)",
              textAlign: "center",
            }}
          >
            Predvolený prístup: <code>admin@cokoladakoller.sk</code> / <code>Koller2026!</code>
            <div style={{ marginTop: 10 }}>
              <Link href="/" style={{ color: "var(--gold-600)", textDecoration: "underline" }}>
                ← Späť na e-shop
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar no-print">
        <div>
          <div className="brand-mark">
            <span className="brand-emblem">
              <span className="brand-diamond">
                <span />
                <span />
                <span />
                <span />
              </span>
            </span>
            <span className="brand-text">
              <span className="brand-sub">administrácia</span>
              <span className="brand-name" style={{ fontSize: "1.2rem" }}>
                KOLLER
              </span>
            </span>
          </div>

          <nav className="admin-nav">
            {[
              { key: "dashboard", label: "Prehľad", icon: LayoutDashboard },
              { key: "orders", label: "Objednávky", icon: ShoppingCart },
              { key: "products", label: "Produkty", icon: Package },
              { key: "logistics", label: "Doprava a platby", icon: Truck },
              { key: "coupons", label: "Zľavové kupóny", icon: Tag },
              { key: "settings", label: "Nastavenia e-shopu", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  id={`admin-tab-${item.key}`}
                  className={`admin-nav-btn ${activeTab === item.key ? "active" : ""}`}
                  onClick={() => {
                    setSelectedOrderId(null);
                    setActiveTab(item.key as TabKey);
                    if (item.key === "dashboard") loadDashboard();
                  }}
                >
                  <Icon size={17} /> {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div style={{ borderTop: "1px solid var(--line-dark-subtle)", paddingTop: 18 }}>
          <div style={{ fontSize: "0.8rem", color: "var(--gold-300)", marginBottom: 4 }}>
            {admin.name}
          </div>
          <div style={{ fontSize: "0.74rem", color: "rgba(250,246,240,0.5)", marginBottom: 14 }}>
            MariaDB · pripojené
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Link href="/" className="admin-nav-btn" style={{ padding: "8px 10px" }}>
              <ExternalLink size={15} /> Otvoriť e-shop
            </Link>
            <button
              type="button"
              className="admin-nav-btn"
              style={{ padding: "8px 10px", color: "#f3b0b0" }}
              onClick={handleLogout}
            >
              <LogOut size={15} /> Odhlásiť sa
            </button>
          </div>
        </div>
      </aside>

      <main className="admin-main">
        {activeTab === "dashboard" && (
          <div>
            <div style={{ marginBottom: 28 }}>
              <h1 className="font-serif" style={{ fontSize: "2.3rem" }}>Prehľad čokoládovne</h1>
              <p style={{ margin: "4px 0 0", color: "var(--ink-500)", fontSize: "0.92rem" }}>
                Aktuálny stav objednávok, tržieb a skladu priamo z databázy MariaDB.
              </p>
            </div>

            {stats && (
              <div className="admin-kpi-grid">
                <div className="kpi-card">
                  <div className="kpi-label">Celkové tržby</div>
                  <div className="kpi-value">{formatPrice(stats.total_revenue)}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--ink-500)", marginTop: 4 }}>
                    Čaká na úhradu: {formatPrice(stats.unpaid_revenue)}
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Objednávky spolu</div>
                  <div className="kpi-value">{stats.total_orders}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--gold-600)", marginTop: 4 }}>
                    Nové na vybavenie: <strong>{stats.new_orders}</strong>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Aktívne produkty</div>
                  <div className="kpi-value">
                    {stats.active_products} / {stats.total_products}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--ink-500)", marginTop: 4 }}>
                    Nízky sklad (≤ 10 ks): {stats.low_stock_products}
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">V príprave</div>
                  <div className="kpi-value">{stats.active_orders}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--ink-500)", marginTop: 4 }}>
                    Potvrdené & balia sa
                  </div>
                </div>
              </div>
            )}

            <div className="panel-card" style={{ padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <h2 className="font-serif" style={{ fontSize: "1.6rem" }}>Posledné objednávky</h2>
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sm"
                  onClick={() => setActiveTab("orders")}
                >
                  Všetky objednávky
                </button>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Číslo</th>
                      <th>Dátum</th>
                      <th>Zákazník</th>
                      <th>Suma</th>
                      <th>Stav</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((o) => {
                      const st = ORDER_STATUS_META[o.status];
                      return (
                        <tr key={o.id}>
                          <td><strong>{o.order_number}</strong></td>
                          <td>{formatDateSk(o.created_at)}</td>
                          <td>{o.customer_name}</td>
                          <td><strong>{formatPrice(o.total)}</strong></td>
                          <td>
                            <span className={`status-pill status-${st.tone}`}>{st.label}</span>
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <button
                              type="button"
                              className="btn btn-outline-dark btn-sm"
                              onClick={() => {
                                setSelectedOrderId(o.id);
                                setActiveTab("orders");
                              }}
                            >
                              Detail
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "products" && <AdminProductsTab />}
        {activeTab === "orders" && <AdminOrdersTab initialOrderId={selectedOrderId} />}
        {activeTab === "logistics" && <AdminLogisticsTab />}
        {activeTab === "coupons" && <AdminCouponsTab />}
        {activeTab === "settings" && <AdminSettingsTab />}
      </main>
    </div>
  );
}
