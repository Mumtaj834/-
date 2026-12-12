
import "./globals.css";

export const metadata = {
  title: "Chiya Chautary",
  description: "Welcome to Chiya Chautary",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
