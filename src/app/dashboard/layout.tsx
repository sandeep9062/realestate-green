import { Container } from "@/components/ui/layout";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Navigation } from "@/components/layout/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background font-sans antialiased">
        <SidebarProvider>
          <div className="min-h-screen">
            <Navigation />
            <main className="flex-1 p-6 overflow-auto">
              <Container>{children}</Container>
            </main>
          </div>
        </SidebarProvider>
      </body>
    </html>
  );
}