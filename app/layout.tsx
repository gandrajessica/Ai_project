import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "DevHire - AI-Powered Job Board",
  description: "Next-generation job board platform built with Next.js, Tailwind CSS, and AI features.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} DevHire Assessment Project. Built with Next.js & AI.
        </footer>
      </body>
    </html>
  );
}
