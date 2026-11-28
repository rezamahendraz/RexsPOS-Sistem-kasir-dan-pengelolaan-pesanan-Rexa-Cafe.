import "../src/styles.css";

export const metadata = {
  title: "Kasir — Rexa Cafe",
  description: "Sistem kasir dan pengelolaan pesanan Rexa Cafe.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
