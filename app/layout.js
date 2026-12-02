
import "./globals.css";

export const metadata = {
  title: "Yūbhi — A Little World Between Day and Night",
  description:
    "A little world between day and night. A quiet digital space to pause, breathe and wander.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
