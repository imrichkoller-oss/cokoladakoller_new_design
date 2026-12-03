import type { OrderStatus, PaymentStatus } from "./types";

export function formatPrice(amount: number | string): string {
  const num = Number(amount || 0);
  return `${num.toFixed(2).replace(".", ",")} €`;
}

export function formatDateSk(dateInput: string | Date): string {
  const d = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(d.getTime())) return String(dateInput);
  return new Intl.DateTimeFormat("sk-SK", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function slugifySk(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 180);
}

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; tone: "gold" | "info" | "amber" | "success" | "muted" | "danger" }
> = {
  new: { label: "Nová", tone: "gold" },
  confirmed: { label: "Potvrdená", tone: "info" },
  preparing: { label: "Pripravuje sa", tone: "amber" },
  shipped: { label: "Odoslaná", tone: "info" },
  delivered: { label: "Doručená", tone: "success" },
  cancelled: { label: "Zrušená", tone: "danger" },
};

export const PAYMENT_STATUS_META: Record<
  PaymentStatus,
  { label: string; tone: "amber" | "success" | "muted" }
> = {
  unpaid: { label: "Neuhradená", tone: "amber" },
  paid: { label: "Uhradená", tone: "success" },
  refunded: { label: "Vrátená", tone: "muted" },
};
