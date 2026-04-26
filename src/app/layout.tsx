import type { Metadata } from "next";
import "./globals.css";
import AdminShell from "./AdminShell";

export const metadata: Metadata = {
  title: "Arisch Admin | Fashion Management",
  description: "Manage your Arisch fashion store — products, orders, customers and more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}
