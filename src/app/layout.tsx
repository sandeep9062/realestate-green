import "./globals.css";
import { Container } from "@/components/ui/layout";

export const metadata = {
  title: {
    template: "%s | ProjectLedger",
    default: "ProjectLedger — Real Estate Reconciliation for RERA",
  },
  description:
    "Reconcile project money, track collections and spot shortfalls without spreadsheets. Built for developers, CAs and auditors managing RERA-compliant real estate projects.",
  openGraph: {
    title: "ProjectLedger — Real Estate Reconciliation for RERA",
    description:
      "Track collections, spot shortfalls and prepare RERA quarterly reports — without spreadsheets.",
    type: "website",
    locale: "en_IN",
    siteName: "ProjectLedger",
  },
  twitter: {
    card: "summary_large_image",
    title: "ProjectLedger — Real Estate Reconciliation for RERA",
    description:
      "Track collections, spot shortfalls and prepare RERA quarterly reports — without spreadsheets.",
  },
  robots: "index, follow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-background">
        <Container>{children}</Container>
      </body>
    </html>
  );
}
