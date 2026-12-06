import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Chandu Singamaneni | Staff Plus Software Engineer",
  description:
    "Portfolio of Chandu Singamaneni — Staff-Plus Software Engineer with 7+ years architecting enterprise systems, high-throughput microservices, hybrid cloud platforms, DevSecOps pipelines, and AI/MCP integrations.",
  keywords: [
    "Chandu Singamaneni",
    "Staff Plus Software Engineer",
    "Enterprise Architect",
    "Canada Revenue Agency",
    "Java Microservices",
    "DevSecOps",
    "Cloud Architecture",
    "Model Context Protocol",
    "Ottawa Software Engineer",
  ],
  authors: [{ name: "Chandu Singamaneni" }],
  creator: "Chandu Singamaneni",
  metadataBase: new URL("https://chandu-portfolio.duckdns.org"),
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://chandu-portfolio.duckdns.org",
    title: "Chandu Singamaneni | Staff Plus Software Engineer",
    description:
      "Enterprise systems architect, DevSecOps leader, and AI integration pioneer based in Ottawa, Ontario.",
    siteName: "Chandu Singamaneni Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chandu Singamaneni | Staff Plus Software Engineer",
    description:
      "Enterprise systems architect, DevSecOps leader, and AI integration pioneer based in Ottawa, Ontario.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const colorSchemeInitScript = `
  try {
    var stored = localStorage.getItem("color-scheme");
    if (stored === "light" || stored === "dark") {
      document.querySelector('meta[name="color-scheme"]').content = stored;
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: colorSchemeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 selection:bg-blue-600 selection:text-white">
        <ThemeProvider>
          <Navbar />
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
