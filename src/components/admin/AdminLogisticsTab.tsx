"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, Check, Truck, CreditCard } from "lucide-react";
import type { PaymentMethod, ShippingMethod } from "@/lib/types";
import { formatPrice } from "@/lib/format";

export function AdminLogisticsTab() {
  const [shipping, setShipping] = useState<ShippingMethod[]>([]);
  const [payments, setPayments] = useState<PaymentMethod[]>([]);
  const [msg, setMsg] = useState("");

  // New shipping form
  const [newShip, setNewShip] = useState({
    name: "",
    description: "",
    price: "3.90",
    free_above: "45",
    estimated_days: "2–4 pracovné dni",
    is_pickup: false,
  });

  // New payment form
  const [newPay, setNewPay] = useState({
    name: "",
    description: "",
    fee: "0",
    only_pickup: false,
    exclude_pickup: false,
  });

  const loadAll = async () => {
    const [sRes, pRes] = await Promise.all([
      fetch("/api/admin/shipping"),
      fetch("/api/admin/payments"),
    ]);
    const sData = await sRes.json();
    const pData = await pRes.json();
    setShipping(sData.shippingMethods || []);
    setPayments(pData.paymentMethods || []);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const flash = (text: string) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 3000);
  };

  const addShipping = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/shipping", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newShip),
    });
    if (res.ok) {
      const data = await res.json();
      setShipping(data.shippingMethods || []);
      setNewShip({
        name: "",
        description: "",
        price: "3.90",
        free_above: "45",
        estimated_days: "2–4 pracovné dni",
        is_pickup: false,
      });
      flash("Spôsob dopravy bol pridaný.");
    }
  };

  const updateShipping = async (m: ShippingMethod, patch: Partial<ShippingMethod>) => {
    const res = await fetch(`/api/admin/shipping/${m.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...m, ...patch }),
    });
    if (res.ok) {
      const data = await res.json();
      setShipping(data.shippingMethods || []);
      flash("Doprava bola aktualizovaná.");
    }
  };

  const deleteShipping = async (id: number) => {
    if (!confirm("Odstrániť tento spôsob dopravy?")) return;
    const res = await fetch(`/api/admin/shipping/${id}`, { method: "DELETE" });
    if (res.ok) {
      const data = await res.json();
      setShipping(data.shippingMethods || []);
      flash("Doprava bola odstránená.");
    }
  };

  const addPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPay),
    });
    if (res.ok) {
      const data = await res.json();
      setPayments(data.paymentMethods || []);
      setNewPay({ name: "", description: "", fee: "0", only_pickup: false, exclude_pickup: false });
      flash("Platobná metóda bola pridaná.");
    }
  };

  const updatePayment = async (m: PaymentMethod, patch: Partial<PaymentMethod>) => {
    const res = await fetch(`/api/admin/payments/${m.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...m, ...patch }),
    });
    if (res.ok) {
      const data = await res.json();
      setPayments(data.paymentMethods || []);
      flash("Platobná metóda bola aktualizovaná.");
    }
  };

  const deletePayment = async (id: number) => {
    if (!confirm("Odstrániť túto platobnú metódu?")) return;
    const res = await fetch(`/api/admin/payments/${id}`, { method: "DELETE" });
    if (res.ok) {
      const data = await res.json();
      setPayments(data.paymentMethods || []);
      flash("Platobná metóda bola odstránená.");
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 className="font-serif" style={{ fontSize: "2.2rem" }}>Doprava a platobné metódy</h1>
        <p style={{ margin: "4px 0 0", color: "var(--ink-500)", fontSize: "0.9rem" }}>
          Spravujte ceny dopravy, limity pre dopravu zdarma a dostupné spôsoby platby v pokladni.
        </p>
      </div>

      {msg && (
        <div className="alert alert-success" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Check size={16} /> {msg}
        </div>
      )}

      {/* SHIPPING */}
      <div className="panel-card">
        <h2 className="panel-title">
          <Truck size={20} color="var(--gold-600)" /> Dopravné metódy
        </h2>

        <div className="admin-table-wrap" style={{ marginBottom: 24 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Názov</th>
                <th>Cena (€)</th>
                <th>Zdarma od (€)</th>
                <th>Dodanie</th>
                <th>Osobný odber</th>
                <th>Aktívna</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {shipping.map((s) => (
                <tr key={s.id}>
                  <td>
                    <strong>{s.name}</strong>
                    <div style={{ fontSize: "0.76rem", color: "var(--ink-500)" }}>{s.description}</div>
                  </td>
                  <td style={{ width: 110 }}>
                    <input
                      type="number"
                      step="0.10"
                      className="input"
                      defaultValue={s.price}
                      onBlur={(e) => updateShipping(s, { price: Number(e.target.value) })}
                    />
                  </td>
                  <td style={{ width: 110 }}>
                    <input
                      type="number"
                      step="1"
                      className="input"
                      placeholder="—"
                      defaultValue={s.free_above ?? ""}
                      onBlur={(e) =>
                        updateShipping(s, {
                          free_above: e.target.value === "" ? null : Number(e.target.value),
                        })
                      }
                    />
                  </td>
                  <td style={{ fontSize: "0.84rem" }}>{s.estimated_days}</td>
                  <td>{s.is_pickup ? "Áno" : "Nie"}</td>
                  <td>
                    <button
                      type="button"
                      className={`status-pill ${s.is_active ? "status-success" : "status-muted"}`}
                      style={{ border: "none", cursor: "pointer" }}
                      onClick={() => updateShipping(s, { is_active: !s.is_active })}
                    >
                      {s.is_active ? "Aktívna" : "Vypnutá"}
                    </button>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <button
                      type="button"
                      className="btn btn-outline-dark btn-sm"
                      onClick={() => deleteShipping(s.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={addShipping} className="form-grid" style={{ paddingTop: 18, borderTop: "1px solid var(--line-light)" }}>
          <div className="form-field">
            <label className="form-label">Nová doprava — Názov *</label>
            <input
              required
              className="input"
              placeholder="Napr. Packeta — Výdajné miesto"
              value={newShip.name}
              onChange={(e) => setNewShip({ ...newShip, name: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Cena (€)</label>
            <input
              type="number"
              step="0.10"
              className="input"
              value={newShip.price}
              onChange={(e) => setNewShip({ ...newShip, price: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Zdarma pri objednávke od (€)</label>
            <input
              type="number"
              className="input"
              value={newShip.free_above}
              onChange={(e) => setNewShip({ ...newShip, free_above: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Doba doručenia</label>
            <input
              className="input"
              value={newShip.estimated_days}
              onChange={(e) => setNewShip({ ...newShip, estimated_days: e.target.value })}
            />
          </div>
          <div className="form-field full">
            <label className="form-label">Popis</label>
            <input
              className="input"
              value={newShip.description}
              onChange={(e) => setNewShip({ ...newShip, description: e.target.value })}
            />
          </div>
          <div className="form-field full" style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={newShip.is_pickup}
                onChange={(e) => setNewShip({ ...newShip, is_pickup: e.target.checked })}
              />
              Ide o osobný odber (nevyžadovať doručovaciu adresu)
            </label>
            <button type="submit" className="btn btn-dark btn-sm">
              <Plus size={14} /> Pridať dopravu
            </button>
          </div>
        </form>
      </div>

      {/* PAYMENTS */}
      <div className="panel-card">
        <h2 className="panel-title">
          <CreditCard size={20} color="var(--gold-600)" /> Platobné metódy
        </h2>

        <div className="admin-table-wrap" style={{ marginBottom: 24 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Názov</th>
                <th>Poplatok (€)</th>
                <th>Pravidlo</th>
                <th>Aktívna</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.name}</strong>
                    <div style={{ fontSize: "0.76rem", color: "var(--ink-500)" }}>{p.description}</div>
                  </td>
                  <td style={{ width: 120 }}>
                    <input
                      type="number"
                      step="0.10"
                      className="input"
                      defaultValue={p.fee}
                      onBlur={(e) => updatePayment(p, { fee: Number(e.target.value) })}
                    />
                  </td>
                  <td style={{ fontSize: "0.82rem", color: "var(--ink-500)" }}>
                    {p.only_pickup
                      ? "Len osobný odber"
                      : p.exclude_pickup
                      ? "Len pri doručení"
                      : `Všetky dopravy (${formatPrice(p.fee)})`}
                  </td>
                  <td>
                    <button
                      type="button"
                      className={`status-pill ${p.is_active ? "status-success" : "status-muted"}`}
                      style={{ border: "none", cursor: "pointer" }}
                      onClick={() => updatePayment(p, { is_active: !p.is_active })}
                    >
                      {p.is_active ? "Aktívna" : "Vypnutá"}
                    </button>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <button
                      type="button"
                      className="btn btn-outline-dark btn-sm"
                      onClick={() => deletePayment(p.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={addPayment} className="form-grid" style={{ paddingTop: 18, borderTop: "1px solid var(--line-light)" }}>
          <div className="form-field">
            <label className="form-label">Nová platba — Názov *</label>
            <input
              required
              className="input"
              placeholder="Napr. Platba kartou online (Stripe / GoPay)"
              value={newPay.name}
              onChange={(e) => setNewPay({ ...newPay, name: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Poplatok (€)</label>
            <input
              type="number"
              step="0.10"
              className="input"
              value={newPay.fee}
              onChange={(e) => setNewPay({ ...newPay, fee: e.target.value })}
            />
          </div>
          <div className="form-field full">
            <label className="form-label">Popis pre zákazníka</label>
            <input
              className="input"
              value={newPay.description}
              onChange={(e) => setNewPay({ ...newPay, description: e.target.value })}
            />
          </div>
          <div className="form-field full" style={{ flexDirection: "row", justifyContent: "flex-end" }}>
            <button type="submit" className="btn btn-dark btn-sm">
              <Plus size={14} /> Pridať platobnú metódu
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
