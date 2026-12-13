import "./globals.css";
import { Container } from "@/components/ui/layout";

export const metadata = {
  title: "ProjectLedger",
  description: "Real Estate Reconciliation SaaS",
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
