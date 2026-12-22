import "./globals.css";

export const metadata = {
  title: "Ark Med | Global Health and Travel",
  description: "Bridging borders in global healthcare: medical tourism, consulting, marketing and procurement.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
