import "./globals.css";
import {Navbar} from "@/components/Navbar";

export const metadata = {
  title: "India News Portal - Hindi News",
  description: "Latest Hindi News, Breaking Stories, and Ads-ready News Portal",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto p-4">{children}</main>
        <footer className="bg-gray-100 text-center py-4 text-sm text-gray-500">
          © {new Date().getFullYear()} India News Portal
        </footer>
      </body>
    </html>
  );
}
