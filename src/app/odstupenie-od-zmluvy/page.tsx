"use client";

import React, { useState } from "react";
import { StoreShell } from "@/components/StoreShell";

export default function WithdrawalPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const res = await fetch("/api/withdrawal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name,
          customer_email: email,
          order_number: orderNumber,
          reason,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Objednávku sa nepodarilo overiť.");
      } else {
        setSuccess(data.message);
        setName("");
        setEmail("");
        setOrderNumber("");
        setReason("");
      }
    } catch {
      setError("Nastala chyba pri odosielaní formulára.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <StoreShell>
      <section className="page-hero" style={{ padding: "52px 0 42px" }}>
        <div className="container">
          <div className="eyebrow eyebrow-light">Formulár pre zákazníkov</div>
          <h1 className="page-hero-title">Odstúpenie od zmluvy</h1>
          <p className="page-hero-sub">
            Pri potravinách je odstúpenie od zmluvy do 14 dní možné len v prípade neotvoreného a
            nepoškodeného originálneho obalu.
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container" style={{ maxWidth: 680 }}>
          <form onSubmit={handleSubmit} className="panel-card">
            <h2 className="font-serif" style={{ fontSize: "1.8rem", marginBottom: 18 }}>
              Overiť objednávku a podať žiadosť
            </h2>

            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <div className="form-grid">
              <div className="form-field full">
                <label className="form-label">Meno a priezvisko *</label>
                <input
                  required
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label className="form-label">E-mail použitý v objednávke *</label>
                <input
                  required
                  type="email"
                  className="input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Číslo objednávky *</label>
                <input
                  required
                  className="input"
                  placeholder="Napr. CK-2026-0001"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                />
              </div>
              <div className="form-field full">
                <label className="form-label">Poznámka / dôvod (voliteľné)</label>
                <textarea
                  rows={3}
                  className="textarea"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-dark"
              style={{ marginTop: 22 }}
              disabled={loading}
            >
              {loading ? "Overujem..." : "Overiť objednávku a odoslať"}
            </button>
          </form>
        </div>
      </section>
    </StoreShell>
  );
}
