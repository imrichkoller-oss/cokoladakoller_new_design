"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, Check, Tag, Settings, KeyRound } from "lucide-react";
import type { Coupon, StoreSettings } from "@/lib/types";
import { formatPrice } from "@/lib/format";

export function AdminCouponsTab() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({
    code: "",
    description: "",
    discount_type: "percent" as "percent" | "fixed",
    discount_value: "10",
    min_order_amount: "20",
    max_uses: "100",
  });

  const loadCoupons = async () => {
    const res = await fetch("/api/admin/coupons");
    const data = await res.json();
    setCoupons(data.coupons || []);
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  const addCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || "Kupón sa nepodarilo vytvoriť.");
      return;
    }
    setCoupons(data.coupons || []);
    setForm({
      code: "",
      description: "",
      discount_type: "percent",
      discount_value: "10",
      min_order_amount: "20",
      max_uses: "100",
    });
    setMsg("Zľavový kupón bol vytvorený.");
    setTimeout(() => setMsg(""), 3000);
  };

  const toggleCoupon = async (c: Coupon) => {
    const res = await fetch(`/api/admin/coupons/${c.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...c, is_active: !c.is_active }),
    });
    if (res.ok) {
      const data = await res.json();
      setCoupons(data.coupons || []);
    }
  };

  const deleteCoupon = async (id: number) => {
    if (!confirm("Odstrániť kupón?")) return;
    const res = await fetch(`/api/admin/coupons/${id}`, { method: "DELETE" });
    if (res.ok) {
      const data = await res.json();
      setCoupons(data.coupons || []);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 className="font-serif" style={{ fontSize: "2.2rem" }}>Zľavové kupóny</h1>
        <p style={{ margin: "4px 0 0", color: "var(--ink-500)", fontSize: "0.9rem" }}>
          Vytvárajte sezónne akcie, percentuálne aj fixné zľavy pre stálych zákazníkov.
        </p>
      </div>

      {msg && (
        <div className="alert alert-success" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Check size={16} /> {msg}
        </div>
      )}

      <div className="panel-card">
        <h2 className="panel-title">
          <Tag size={19} color="var(--gold-600)" /> Aktuálne kupóny
        </h2>
        <div className="admin-table-wrap" style={{ marginBottom: 24 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Kód</th>
                <th>Zľava</th>
                <th>Min. objednávka</th>
                <th>Využitia</th>
                <th>Stav</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id}>
                  <td>
                    <strong>{c.code}</strong>
                    <div style={{ fontSize: "0.76rem", color: "var(--ink-500)" }}>{c.description}</div>
                  </td>
                  <td>
                    <strong>
                      {c.discount_type === "percent"
                        ? `${c.discount_value} %`
                        : formatPrice(c.discount_value)}
                    </strong>
                  </td>
                  <td>{formatPrice(c.min_order_amount)}</td>
                  <td>
                    {c.used_count} / {c.max_uses ?? "∞"}
                  </td>
                  <td>
                    <button
                      type="button"
                      className={`status-pill ${c.is_active ? "status-success" : "status-muted"}`}
                      style={{ border: "none", cursor: "pointer" }}
                      onClick={() => toggleCoupon(c)}
                    >
                      {c.is_active ? "Aktívny" : "Vypnutý"}
                    </button>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <button
                      type="button"
                      className="btn btn-outline-dark btn-sm"
                      onClick={() => deleteCoupon(c.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={addCoupon} className="form-grid" style={{ paddingTop: 18, borderTop: "1px solid var(--line-light)" }}>
          <div className="form-field">
            <label className="form-label">Kód kupónu *</label>
            <input
              required
              className="input"
              placeholder="VIANOCE15"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Typ zľavy</label>
            <select
              className="select"
              value={form.discount_type}
              onChange={(e) =>
                setForm({ ...form, discount_type: e.target.value as "percent" | "fixed" })
              }
            >
              <option value="percent">Percentuálna (%)</option>
              <option value="fixed">Fixná suma (€)</option>
            </select>
          </div>
          <div className="form-field">
            <label className="form-label">Hodnota zľavy *</label>
            <input
              required
              type="number"
              step="0.10"
              className="input"
              value={form.discount_value}
              onChange={(e) => setForm({ ...form, discount_value: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Min. objednávka (€)</label>
            <input
              type="number"
              step="1"
              className="input"
              value={form.min_order_amount}
              onChange={(e) => setForm({ ...form, min_order_amount: e.target.value })}
            />
          </div>
          <div className="form-field full">
            <label className="form-label">Popis kupónu</label>
            <input
              className="input"
              placeholder="Napr. Vianočná zľava 15 %"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="form-field full" style={{ flexDirection: "row", justifyContent: "flex-end" }}>
            <button type="submit" className="btn btn-gold btn-sm">
              <Plus size={14} /> Vytvoriť kupón
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AdminSettingsTab() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwSaving, setPwSaving] = useState(false);
  const [pwError, setPwError] = useState("");
  const [pwSuccess, setPwSuccess] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((d) => setSettings(d.settings || null));
  }, []);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError("");
    setPwSuccess("");
    setPwSaving(true);
    try {
      const res = await fetch("/api/admin/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          current_password: currentPassword,
          new_password: newPassword,
          confirm_password: confirmPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPwError(data.error || "Heslo sa nepodarilo zmeniť.");
        return;
      }
      setPwSuccess(data.message || "Heslo bolo úspešne zmenené.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setPwError("Nastala chyba pri zmene hesla.");
    } finally {
      setPwSaving(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setSaved(false);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        const d = await res.json();
        setSettings(d.settings);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } finally {
      setSaving(false);
    }
  };

  if (!settings) return <div>Načítavam nastavenia...</div>;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 className="font-serif" style={{ fontSize: "2.2rem" }}>Nastavenia e-shopu</h1>
        <p style={{ margin: "4px 0 0", color: "var(--ink-500)", fontSize: "0.9rem" }}>
          Minimálna hodnota objednávky, sezónny oznam o teplom počasí, darčekové balenie a bankové údaje.
        </p>
      </div>

      {saved && (
        <div className="alert alert-success" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Check size={16} /> Nastavenia boli uložené do MariaDB a okamžite platia v e-shope.
        </div>
      )}

      <form onSubmit={handleSave} className="panel-card">
        <h2 className="panel-title">
          <Settings size={19} color="var(--gold-600)" /> Obchodné parametre
        </h2>

        <div className="form-grid">
          <div className="form-field">
            <label className="form-label">Minimálna hodnota objednávky (€)</label>
            <input
              type="number"
              step="0.50"
              className="input"
              value={settings.min_order_amount}
              onChange={(e) =>
                setSettings({ ...settings, min_order_amount: Number(e.target.value) })
              }
            />
          </div>
          <div className="form-field">
            <label className="form-label">Doprava zdarma od (€)</label>
            <input
              type="number"
              step="1"
              className="input"
              value={settings.free_shipping_threshold}
              onChange={(e) =>
                setSettings({ ...settings, free_shipping_threshold: Number(e.target.value) })
              }
            />
          </div>
          <div className="form-field">
            <label className="form-label">Sadzba DPH (%)</label>
            <input
              type="number"
              className="input"
              value={settings.vat_rate}
              onChange={(e) => setSettings({ ...settings, vat_rate: Number(e.target.value) })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Cena darčekového balenia (€)</label>
            <input
              type="number"
              step="0.10"
              className="input"
              value={settings.gift_wrapping_price}
              onChange={(e) =>
                setSettings({ ...settings, gift_wrapping_price: Number(e.target.value) })
              }
            />
          </div>
          <div className="form-field full">
            <label style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
              <input
                type="checkbox"
                checked={settings.gift_wrapping_enabled}
                onChange={(e) =>
                  setSettings({ ...settings, gift_wrapping_enabled: e.target.checked })
                }
              />
              Ponúkať darčekové balenie v košíku a pokladni
            </label>
          </div>
          <div className="form-field full">
            <label className="form-label">Popis darčekového balenia</label>
            <input
              className="input"
              value={settings.gift_wrapping_label}
              onChange={(e) =>
                setSettings({ ...settings, gift_wrapping_label: e.target.value })
              }
            />
          </div>

          <div className="form-field full" style={{ paddingTop: 14, borderTop: "1px solid var(--line-light)" }}>
            <label style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={settings.heat_notice_enabled}
                onChange={(e) =>
                  setSettings({ ...settings, heat_notice_enabled: e.target.checked })
                }
              />
              Zobrazovať hornú lištu s oznamom o preprave čokolády v teplom počasí
            </label>
          </div>
          <div className="form-field full">
            <label className="form-label">Text sezónneho oznamu</label>
            <textarea
              rows={2}
              className="textarea"
              value={settings.heat_notice_text}
              onChange={(e) =>
                setSettings({ ...settings, heat_notice_text: e.target.value })
              }
            />
          </div>

          <div className="form-field">
            <label className="form-label">Bankový IBAN (pre QR a prevody)</label>
            <input
              className="input"
              value={settings.bank_iban}
              onChange={(e) => setSettings({ ...settings, bank_iban: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">BIC / SWIFT</label>
            <input
              className="input"
              value={settings.bank_bic}
              onChange={(e) => setSettings({ ...settings, bank_bic: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Názov príjemcu</label>
            <input
              className="input"
              value={settings.bank_recipient}
              onChange={(e) => setSettings({ ...settings, bank_recipient: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Kontaktný e-mail e-shopu</label>
            <input
              className="input"
              value={settings.contact_email}
              onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
            />
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 26 }}>
          <button type="submit" className="btn btn-gold" disabled={saving}>
            {saving ? "Ukladám..." : "Uložiť nastavenia"}
          </button>
        </div>
      </form>

      <form onSubmit={handlePasswordChange} className="panel-card" style={{ marginTop: 24 }}>
        <h2 className="panel-title">
          <KeyRound size={19} color="var(--gold-600)" /> Zabezpečenie účtu — zmena hesla
        </h2>

        {pwError && <div className="alert alert-danger">{pwError}</div>}
        {pwSuccess && (
          <div className="alert alert-success" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Check size={16} /> {pwSuccess}
          </div>
        )}

        <div className="form-grid">
          <div className="form-field full">
            <label className="form-label" htmlFor="admin-pw-current">
              Aktuálne heslo
            </label>
            <input
              id="admin-pw-current"
              type="password"
              required
              autoComplete="current-password"
              className="input"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="admin-pw-new">
              Nové heslo (min. 10 znakov)
            </label>
            <input
              id="admin-pw-new"
              type="password"
              required
              minLength={10}
              autoComplete="new-password"
              className="input"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="admin-pw-confirm">
              Potvrdenie nového hesla
            </label>
            <input
              id="admin-pw-confirm"
              type="password"
              required
              minLength={10}
              autoComplete="new-password"
              className="input"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 22 }}>
          <button type="submit" className="btn btn-dark" disabled={pwSaving}>
            {pwSaving ? "Mením heslo..." : "Zmeniť heslo administrátora"}
          </button>
        </div>
      </form>
    </div>
  );
}
