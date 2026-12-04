import "./globals.css";
import { IBM_Plex_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex" });
export const metadata = { title: "SE Portal", description: "Software Engineering learning and management portal" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={plex.variable}>
      <body className="font-sans"><ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>{children}</ThemeProvider></body>
    </html>
  );
}
