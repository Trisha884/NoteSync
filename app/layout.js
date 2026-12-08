
import "./globals.css";

export const metadata = {
  title: "NoteSync | Your Academic Notes Library",
  description:
    "Discover, share and organise academic notes across your college sections.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
