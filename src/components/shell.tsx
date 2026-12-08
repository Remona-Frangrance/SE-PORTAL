"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  Bell,
  BookOpen,
  CalendarCheck,
  ClipboardCheck,
  FileText,
  FlaskConical,
  FolderLock,
  GraduationCap,
  HelpCircle,
  Info,
  Layers,
  LayoutDashboard,
  ListTree,
  LogOut,
  Megaphone,
  Menu,
  MessageCircleQuestion,
  Presentation,
  Settings,
  Sparkles,
  TicketCheck,
  Users,
  Video,
  Workflow,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { signOut } from "@/actions/auth";

const ICONS = {
  LayoutDashboard,
  Info,
  FolderLock,
  CalendarCheck,
  ListTree,
  Layers,
  Presentation,
  FlaskConical,
  ClipboardCheck,
  Sparkles,
  TicketCheck,
  Video,
  HelpCircle,
  MessageCircleQuestion,
  Users,
  Workflow,
  GraduationCap,
  BarChart3,
  Megaphone,
  Settings,
  BookOpen,
  Bell,
  FileText,
} as const;

export type NavIcon = keyof typeof ICONS;
export type NavItem = { href: string; label: string; icon: NavIcon };

export function Shell({ nav, userName, roleLabel, children }: { nav: NavItem[]; userName: string; roleLabel: string; children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const base = nav[0].href;
  const list = (
    <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
      {nav.map(({ href, label, icon }) => {
        const Icon = ICONS[icon];
        const hasMoreSpecificMatch = nav.some((n) => n.href !== href && n.href.startsWith(href + "/") && (path === n.href || path.startsWith(n.href + "/")));
        const active = href === base ? path === href : (path === href || path.startsWith(href + "/")) && !hasMoreSpecificMatch;
        return (
          <Link key={href} href={href} prefetch={false} onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
              active
                ? "bg-gradient-to-r from-indigo-600 to-violet-600 font-medium text-white shadow-sm"
                : "text-muted hover:bg-brand/10 hover:text-ink"
            )}>
            <Icon className="h-4 w-4 shrink-0" />{label}
          </Link>
        );
      })}
    </nav>
  );
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[256px_1fr]">
      <aside className="sticky top-0 hidden h-screen flex-col border-r border-line bg-surface lg:flex">
        <div className="border-b border-line bg-gradient-to-r from-indigo-600/10 via-violet-600/5 to-emerald-500/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-emerald-500 text-xs font-bold text-white shadow-sm">SE</span>
            <div>
              <p className="font-bold text-ink">SE Portal</p>
              <p className="text-xs font-medium text-brand">{roleLabel}</p>
            </div>
          </div>
        </div>
        {list}
      </aside>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="relative flex h-full w-72 flex-col bg-surface">
            <button aria-label="Close menu" className="absolute right-3 top-3" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
            <div className="border-b border-line bg-gradient-to-r from-indigo-600/10 via-violet-600/5 to-emerald-500/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-emerald-500 text-xs font-bold text-white shadow-sm">SE</span>
            <div>
              <p className="font-bold text-ink">SE Portal</p>
              <p className="text-xs font-medium text-brand">{roleLabel}</p>
            </div>
          </div>
        </div>
            {list}
          </aside>
        </div>
      )}
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-surface/90 px-4 py-3 backdrop-blur lg:px-8">
          <button aria-label="Open menu" className="lg:hidden" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></button>
          <span className="hidden text-sm text-muted lg:block">Signed in as {userName}</span>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <form action={signOut}><button className="btn-ghost"><LogOut className="h-4 w-4" />Sign out</button></form>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
