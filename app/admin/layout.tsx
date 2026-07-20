import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AmbientBackground } from "@/components/ui/ambient-background";

export const metadata = {
  title: "Admin | Danyal Ansari",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Add auth check here — redirect to /admin/login if not authenticated

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AdminSidebar />
        <main
          className="flex-1 min-h-screen relative"
          style={{ background: "var(--color-void)" }}
        >
          <AmbientBackground />

          {/* Top bar */}
          <div
            className="sticky top-0 z-40 flex items-center gap-4 px-6 py-3 border-b"
            style={{
              borderColor: "var(--color-border-default)",
              background: "oklch(0.05 0.01 285 / 0.8)",
              backdropFilter: "blur(12px)",
            }}
          >
            <SidebarTrigger className="text-muted-foreground hover:text-foreground transition-colors" />
          </div>

          {/* Content */}
          <div className="relative z-10 p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}