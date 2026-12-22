"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LayoutGrid, LogOut, Mail, Menu, RadioTower, UserRound, Users, X } from "lucide-react";
import { portalCopy } from "@/lib/i18n";
import { usePreferences } from "@/context/PreferencesContext";
import { Badge } from "@/components/ui/Badge";

interface SidebarProps {
  onLogout: () => void;
  userEmail?: string | null;
  displayName?: string;
  isAdmin?: boolean;
  adminRole?: string;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export default function Sidebar({
  onLogout,
  userEmail,
  displayName,
  isAdmin = false,
  adminRole,
  isMobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const { locale } = usePreferences();
  const t = portalCopy[locale].shell;
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (!isMobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseMobile?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isMobileOpen, onCloseMobile]);

  const navItems = [
    { name: t.overview, path: "/dashboard", icon: LayoutGrid },
    { name: t.devices, path: "/dashboard/devices", icon: RadioTower },
    ...(isAdmin
      ? [
          { name: t.customers, path: "/dashboard/customers", icon: Users },
          { name: t.waitlist, path: "/dashboard/waitlist", icon: Mail },
        ]
      : []),
    { name: t.account, path: "/dashboard/account", icon: UserRound },
  ];

  const content = (
    <div className="aim-sidebar-inner">
      <div>
        <div className="aim-sidebar-brand">
          <Link
            href="/dashboard"
            className="aim-brand-link"
            onClick={onCloseMobile}
            aria-label="AIM overview"
          >
            <Image
              src="/HV_logo_TM_nobg.png"
              alt=""
              width={36}
              height={36}
              className="aim-brand-logo"
              priority
            />
            <Image
              src="/AIMlogo.png"
              alt=""
              width={62}
              height={24}
              className="aim-brand-word h-5 w-auto object-contain brightness-110"
              priority
            />
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            className="aim-sidebar-toggle hidden md:grid"
            aria-label={collapsed ? t.expandSidebar : t.collapseSidebar}
            aria-expanded={!collapsed}
            title={collapsed ? t.expandSidebar : t.collapseSidebar}
          >
            <Menu size={18} />
          </button>
          {isMobileOpen && onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="aim-sidebar-close md:hidden"
              aria-label={t.closeMenu}
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="aim-workspace-label">{t.workspace}</div>
        <nav aria-label={t.mainNavLabel} className="aim-sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.path ||
              (item.path !== "/dashboard" && pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={onCloseMobile}
                aria-label={item.name}
                title={collapsed ? item.name : undefined}
                aria-current={active ? "page" : undefined}
                className={`aim-nav-link ${active ? "is-active" : ""}`}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span className="aim-nav-label">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="aim-sidebar-footer">
        <div className="aim-sidebar-profile">
          <span className="aim-avatar">
            {(displayName || userEmail || "S").charAt(0).toUpperCase()}
          </span>
          <span className="aim-profile-details min-w-0">
            <strong className="flex items-center gap-1.5 truncate">
              <span className="truncate">{displayName || "User"}</span>
              {isAdmin && (
                <Badge variant="online" className="!px-1.5 !py-0 text-[10px] uppercase">
                  {adminRole || t.adminRoleFallback}
                </Badge>
              )}
            </strong>
            <small className="block truncate">{userEmail || "AIM"}</small>
          </span>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="aim-signout"
          aria-label={t.signOut}
          title={collapsed ? t.signOut : undefined}
        >
          <LogOut size={16} />
          <span className="aim-signout-label">{t.signOut}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className={`aim-sidebar hidden md:block ${collapsed ? "is-collapsed" : ""}`}>
        {content}
      </aside>
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <button
            type="button"
            className="fixed inset-0 bg-black/60"
            aria-label={t.closeMenu}
            onClick={onCloseMobile}
          />
          <aside className="aim-sidebar relative z-10 h-full w-64">{content}</aside>
        </div>
      )}
    </>
  );
}
