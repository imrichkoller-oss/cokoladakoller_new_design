"use client";

import React, { useEffect, useState } from "react";
import { Eye, Printer, X, Check, Gift } from "lucide-react";
import type { Order, OrderStatus, PaymentStatus } from "@/lib/types";
import {
  formatDateSk,
  formatPrice,
  ORDER_STATUS_META,
  PAYMENT_STATUS_META,
} from "@/lib/format";

export function AdminOrdersTab({ initialOrderId }: { initialOrderId?: number | null }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Order | null>(null);

  const [editStatus, setEditStatus] = useState<OrderStatus>("new");
  const [editPayStatus, setEditPayStatus] = useState<PaymentStatus>("unpaid");
  const [editNote, setEditNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  const loadOrders = async (status = statusFilter) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/orders?status=${encodeURIComponent(status)}`);
      const data = await res.json();
      const list: Order[] = data.orders || [];
      setOrders(list);
      if (initialOrderId) {
        const found = list.find((o) => o.id === initialOrderId);
        if (found) openOrder(found);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders(statusFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const openOrder = (o: Order) => {
    setSelected(o);
    setEditStatus(o.status);
    setEditPayStatus(o.payment_status);
    setEditNote(o.admin_note || "");
    setSavedMsg("");
  };

  const handleSaveOrder = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/orders/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: editStatus,
          payment_status: editPayStatus,
          admin_note: editNote,
        }),
      });
      const data = await res.json();
      if (res.ok && data.order) {
        setSelected(data.order);
        setSavedMsg("Zmeny objednávky boli uložené.");
        await loadOrders(statusFilter);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 className="font-serif" style={{ fontSize: "2.2rem" }}>Správa objednávok</h1>
        <p style={{ margin: "4px 0 0", color: "var(--ink-500)", fontSize: "0.9rem" }}>
          Prehľad prichádzajúcich objednávok, úhrady prevodom, stavy expedície a tlač dodacích listov.
        </p>
      </div>

      <div className="filter-tabs" style={{ marginBottom: 20 }}>
        {[
          { key: "all", label: "Všetky" },
          { key: "new", label: "Nové" },
          { key: "confirmed", label: "Potvrdené" },
          { key: "preparing", label: "Pripravujú sa" },
          { key: "shipped", label: "Odoslané" },
          { key: "delivered", label: "Doručené" },
          { key: "cancelled", label: "Zrušené" },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            className={`filter-tab ${statusFilter === t.key ? "active" : ""}`}
            onClick={() => setStatusFilter(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Číslo / VS</th>
              <th>Dátum</th>
              <th>Zákazník</th>
              <th>Doprava & platba</th>
              <th>Suma</th>
              <th>Stav & platba</th>
              <th style={{ textAlign: "right" }}>Detail</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: 36 }}>
                  Načítavam objednávky...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: 36, color: "var(--ink-500)" }}>
                  Žiadne objednávky v tomto filtri.
                </td>
              </tr>
            ) : (
              orders.map((o) => {
                const st = ORDER_STATUS_META[o.status];
                const pst = PAYMENT_STATUS_META[o.payment_status];
                return (
                  <tr key={o.id}>
                    <td style={{ whiteSpace: "nowrap" }}>
                      <strong>{o.order_number}</strong>
                      <div style={{ fontSize: "0.75rem", color: "var(--ink-500)" }}>
                        VS: {o.variable_symbol}
                      </div>
                    </td>
                    <td style={{ whiteSpace: "nowrap", fontSize: "0.82rem" }}>
                      {formatDateSk(o.created_at)}
                    </td>
                    <td>
                      <strong>{o.customer_name}</strong>
                      <div style={{ fontSize: "0.75rem", color: "var(--ink-500)" }}>
                        {o.customer_email}
                      </div>
                    </td>
                    <td style={{ fontSize: "0.82rem" }}>
                      <div>{o.shipping_method_name}</div>
                      <div style={{ color: "var(--ink-500)" }}>{o.payment_method_name}</div>
                    </td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      <strong>{formatPrice(o.total)}</strong>
                      {o.gift_wrapping && (
                        <div style={{ fontSize: "0.71rem", color: "var(--gold-600)" }}>
                          + Darček
                        </div>
                      )}
                    </td>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-start" }}>
                        <span className={`status-pill status-${st.tone}`}>{st.label}</span>
                        <span className={`status-pill status-${pst.tone}`}>{pst.label}</span>
                      </div>
                    </td>
                    <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                      <button
                        type="button"
                        className="btn btn-outline-dark btn-sm"
                        onClick={() => openOrder(o)}
                      >
                        <Eye size={14} /> Otvoriť
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header no-print">
              <div>
                <h3 className="font-serif" style={{ fontSize: "1.6rem", color: "var(--ivory-50)" }}>
                  Objednávka {selected.order_number}
                </h3>
                <span style={{ fontSize: "0.78rem", color: "var(--gold-300)" }}>
                  VS: {selected.variable_symbol} · {formatDateSk(selected.created_at)}
                </span>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <button
                  type="button"
                  className="btn btn-outline-light btn-sm"
                  onClick={() => window.print()}
                >
                  <Printer size={14} /> Tlačiť
                </button>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  style={{ background: "none", border: "none", color: "var(--ivory-50)", cursor: "pointer" }}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="modal-body">
              <div className="form-grid" style={{ marginBottom: 22 }}>
                <div style={{ padding: 16, background: "var(--ivory-50)", border: "1px solid var(--line-light)" }}>
                  <div className="form-label" style={{ marginBottom: 6 }}>Zákazník & adresa</div>
                  <div style={{ fontWeight: 600 }}>{selected.customer_name}</div>
                  <div style={{ fontSize: "0.86rem", color: "var(--ink-700)" }}>
                    {selected.customer_email} · {selected.customer_phone}
                  </div>
                  {selected.company_name && (
                    <div style={{ fontSize: "0.84rem", marginTop: 6 }}>
                      Firma: <strong>{selected.company_name}</strong>
                      {selected.company_ico ? ` · IČO: ${selected.company_ico}` : ""}
                      {selected.company_dic ? ` · DIČ: ${selected.company_dic}` : ""}
                    </div>
                  )}
                  <div style={{ fontSize: "0.86rem", marginTop: 8 }}>
                    {selected.shipping_street}, {selected.shipping_zip} {selected.shipping_city}
                  </div>
                </div>

                <div style={{ padding: 16, background: "var(--ivory-50)", border: "1px solid var(--line-light)" }}>
                  <div className="form-label" style={{ marginBottom: 6 }}>Doprava, platba & poznámky</div>
                  <div style={{ fontSize: "0.88rem" }}>
                    Doprava: <strong>{selected.shipping_method_name}</strong> (
                    {formatPrice(selected.shipping_price)})
                  </div>
                  <div style={{ fontSize: "0.88rem", marginTop: 4 }}>
                    Platba: <strong>{selected.payment_method_name}</strong>
                  </div>
                  {selected.gift_wrapping && (
                    <div style={{ fontSize: "0.84rem", marginTop: 8, color: "var(--gold-600)" }}>
                      <Gift size={13} style={{ display: "inline", marginRight: 5 }} />
                      <strong>Darčekové balenie</strong>
                      {selected.gift_note ? `: „${selected.gift_note}“` : ""}
                    </div>
                  )}
                  {selected.customer_note && (
                    <div style={{ fontSize: "0.84rem", marginTop: 8, color: "var(--ink-700)" }}>
                      Poznámka zákazníka: <em>{selected.customer_note}</em>
                    </div>
                  )}
                </div>
              </div>

              <div className="admin-table-wrap" style={{ marginBottom: 20 }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Položka</th>
                      <th>SKU</th>
                      <th>Množstvo</th>
                      <th>Cena / ks</th>
                      <th style={{ textAlign: "right" }}>Spolu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(selected.items || []).map((it) => (
                      <tr key={it.id}>
                        <td><strong>{it.product_name}</strong></td>
                        <td>{it.product_sku || "—"}</td>
                        <td>{it.quantity} ks</td>
                        <td>{formatPrice(it.unit_price)}</td>
                        <td style={{ textAlign: "right", fontWeight: 600 }}>
                          {formatPrice(it.line_total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ maxWidth: 320, marginLeft: "auto", marginBottom: 24 }}>
                <div className="summary-row">
                  <span>Medzisúčet</span>
                  <span>{formatPrice(selected.subtotal)}</span>
                </div>
                {selected.discount_amount > 0 && (
                  <div className="summary-row" style={{ color: "var(--success)" }}>
                    <span>Zľava ({selected.coupon_code})</span>
                    <span>−{formatPrice(selected.discount_amount)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Doprava</span>
                  <span>{formatPrice(selected.shipping_price)}</span>
                </div>
                {selected.payment_fee > 0 && (
                  <div className="summary-row">
                    <span>Poplatok za platbu</span>
                    <span>{formatPrice(selected.payment_fee)}</span>
                  </div>
                )}
                {selected.gift_wrapping_fee > 0 && (
                  <div className="summary-row">
                    <span>Darčekové balenie</span>
                    <span>{formatPrice(selected.gift_wrapping_fee)}</span>
                  </div>
                )}
                <div className="summary-total">
                  <span>Spolu s DPH</span>
                  <span>{formatPrice(selected.total)}</span>
                </div>
              </div>

              {/* STATUS EDITOR */}
              <div
                className="no-print"
                style={{
                  paddingTop: 20,
                  borderTop: "1px solid var(--line-light-strong)",
                }}
              >
                {savedMsg && (
                  <div className="alert alert-success" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Check size={16} /> {savedMsg}
                  </div>
                )}
                <div className="form-grid">
                  <div className="form-field">
                    <label className="form-label">Stav objednávky</label>
                    <select
                      className="select"
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
                    >
                      <option value="new">Nová</option>
                      <option value="confirmed">Potvrdená</option>
                      <option value="preparing">Pripravuje sa</option>
                      <option value="shipped">Odoslaná</option>
                      <option value="delivered">Doručená</option>
                      <option value="cancelled">Zrušená</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">Stav platby</label>
                    <select
                      className="select"
                      value={editPayStatus}
                      onChange={(e) => setEditPayStatus(e.target.value as PaymentStatus)}
                    >
                      <option value="unpaid">Neuhradená</option>
                      <option value="paid">Uhradená</option>
                      <option value="refunded">Vrátená</option>
                    </select>
                  </div>
                  <div className="form-field full">
                    <label className="form-label">Interná poznámka (viditeľná len v admine)</label>
                    <textarea
                      rows={2}
                      className="textarea"
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                    />
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 18 }}>
                  <button
                    type="button"
                    className="btn btn-gold"
                    disabled={saving}
                    onClick={handleSaveOrder}
                  >
                    {saving ? "Ukladám..." : "Uložiť zmeny objednávky"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
