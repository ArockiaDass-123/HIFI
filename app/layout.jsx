import "./globals.css";

export const metadata = {
  title: "HIFI Pay | Merchant Dashboard",
  description: "HIFI Pay merchant payments dashboard"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}