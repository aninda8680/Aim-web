"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, ShieldAlert } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePreferences } from "@/context/PreferencesContext";
import { portalCopy } from "@/lib/i18n";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import { PageTransition } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/Primitives";
import { Skeleton } from "@/components/ui/Skeleton";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, admin, isAdmin, customer, displayName, loading, logout } = useAuth();
  const { locale } = usePreferences();
  const t = portalCopy[locale].shell;

  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/login");
    } catch (e) {
      console.error("Logout error:", e);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[var(--bg-canvas)] p-6">
        <div className="mx-auto max-w-6xl space-y-6">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-8 w-48" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!isAdmin && customer?.status && customer.status.toLowerCase() === "inactive") {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-[var(--bg-canvas)] p-6">
        <div className="panel w-full max-w-md space-y-4 p-6">
          <div className="text-[var(--offline-text)]">
            <ShieldAlert size={24} />
          </div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            {t.inactiveTitle}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {t.inactiveBody(user.email || "")}
          </p>
          <Button onClick={handleLogout}>
            <LogOut size={15} />
            {t.signOut}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Sidebar
        onLogout={handleLogout}
        userEmail={user.email}
        displayName={displayName}
        isAdmin={isAdmin}
        adminRole={admin?.role}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavbar
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          userEmail={user.email}
          displayName={displayName}
        />

        <main className="flex-1 overflow-y-auto">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </div>
  );
}
