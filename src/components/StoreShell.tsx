import React from "react";
import { Header } from "./Header";
import { CartDrawer } from "./CartDrawer";
import { Footer } from "./Footer";

export function StoreShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
