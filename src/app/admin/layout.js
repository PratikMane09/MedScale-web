'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Stethoscope,
  Building2,
  BedDouble,
  Settings,
  Bell,
  Search,
  ChevronRight,
  LogOut,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import adminService from '@/lib/api/adminService';

// ── Breakpoints ───────────────────────────────────────────────────────────────
const MOBILE_BREAKPOINT = 768;   // below → overlay drawer
const TABLET_BREAKPOINT = 1024;  // below → collapsed rail (icons only)

// ── Navigation Config ─────────────────────────────────────────────────────────
const NAV_SECTIONS = [
  {
    label: 'MAIN',
    items: [
      { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { label: 'Hospitals', href: '/admin/dashboard/hospitals', icon: Building2 },
      { label: 'Doctors', href: '/admin/dashboard/doctors', icon: Stethoscope },
      { label: 'Specialties', href: '/admin/dashboard/specialties', icon: ShieldCheck },
      { label: 'Treatments', href: '/admin/dashboard/treatments', icon: BedDouble },
    ],
  },
  // {
  //   label: 'SYSTEM',
  //   items: [
  //     { label: 'Settings', href: '/admin/dashboard/settings', icon: Settings },
  //   ],
  // },
];

// ── SidebarItem ───────────────────────────────────────────────────────────────
function SidebarItem({ item, collapsed, active, onClick }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onClick}
      title={collapsed ? item.label : undefined}
      className={`
        group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
        transition-all duration-150 select-none min-h-[44px]
        ${active
          ? 'bg-[#1A6EBD]/20 text-white border-l-[3px] border-[#1A6EBD] pl-[9px]'
          : 'text-[#CBD5E1] hover:text-white hover:bg-white/5 border-l-[3px] border-transparent pl-[9px]'
        }
      `}
    >
      <Icon
        size={18}
        className={`shrink-0 ${active ? 'text-[#1A6EBD]' : 'text-[#64748B] group-hover:text-[#94A3B8]'}`}
      />
      {!collapsed && <span className="truncate">{item.label}</span>}
      {!collapsed && active && (
        <ChevronRight size={14} className="ml-auto text-[#1A6EBD] opacity-70" />
      )}
    </Link>
  );
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
function Sidebar({ collapsed, setCollapsed, isMobile, mobileOpen, setMobileOpen, handleLogout }) {
  const pathname = usePathname();

  const handleNavClick = useCallback(() => {
    // On mobile drawer, close after navigation
    if (isMobile) setMobileOpen(false);
  }, [isMobile, setMobileOpen]);

  // Sidebar is visible when:
  //   desktop → always (collapsed = rail, expanded = full)
  //   mobile  → only when mobileOpen
  const visible = isMobile ? mobileOpen : true;

  return (
    <aside
      className={`
        fixed top-0 left-0 h-full z-40 flex flex-col
        bg-[#0F2A47] border-r border-white/5
        transition-all duration-300 ease-in-out
        ${isMobile
          ? `w-[240px] ${visible ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}`
          : `${collapsed ? 'w-[72px]' : 'w-[240px]'} translate-x-0`
        }
      `}
      aria-hidden={isMobile && !mobileOpen}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-white/5 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-[#1A6EBD] flex items-center justify-center shrink-0">
          <ShieldCheck size={16} className="text-white" />
        </div>

        {/* Show label: desktop expanded OR mobile drawer */}
        {(!collapsed || isMobile) && (
          <div className="overflow-hidden">
            <p className="text-white font-bold text-sm leading-tight">MedScale</p>
            <p className="text-[#64748B] text-[10px] uppercase tracking-widest">Admin Console</p>
          </div>
        )}

        {/* Desktop collapse toggle */}
        {!isMobile && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto p-1 rounded text-[#64748B] hover:text-white transition-colors"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <Menu size={16} /> : <X size={16} />}
          </button>
        )}

        {/* Mobile close button */}
        {isMobile && (
          <button
            onClick={() => setMobileOpen(false)}
            className="ml-auto p-1 rounded text-[#64748B] hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            {(!collapsed || isMobile) && (
              <p className="px-3 mb-2 text-[10px] font-bold tracking-[0.12em] text-[#334155] uppercase">
                {section.label}
              </p>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== '/admin/dashboard' && pathname.startsWith(item.href));
                return (
                  <SidebarItem
                    key={item.href}
                    item={item}
                    collapsed={collapsed && !isMobile}
                    active={active}
                    onClick={handleNavClick}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-2 py-3 border-t border-white/5">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#CBD5E1] hover:text-white hover:bg-white/5 text-sm font-medium transition-colors min-h-[44px]"
        >
          <LogOut size={16} className="shrink-0 text-[#64748B]" />
          {(!collapsed || isMobile) && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}

// ── TopHeader ─────────────────────────────────────────────────────────────────
function TopHeader({ sidebarOffset, isMobile, onMenuClick }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  const crumbs = pathname
    .replace('/admin/dashboard', '')
    .split('/')
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1));

  return (
    <header
      className="fixed top-0 right-0 z-30 h-16 bg-white border-b border-[#E4E9EF] flex items-center px-4 md:px-6 gap-3 transition-all duration-300"
      style={{ left: sidebarOffset }}
    >
      {/* Mobile hamburger */}
      {isMobile && (
        <button
          onClick={onMenuClick}
          className="p-2 -ml-1 rounded-lg hover:bg-[#F8FAFB] transition-colors text-[#64748B]"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      )}

      {/* Breadcrumb — hide on very small screens when search is open */}
      <div className={`flex items-center gap-1.5 text-sm text-[#64748B] flex-1 min-w-0 ${searchOpen ? 'hidden sm:flex' : 'flex'}`}>
        <span className="font-semibold text-[#0F2A47] shrink-0">Admin</span>
        {crumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1.5 min-w-0">
            <ChevronRight size={14} className="text-[#CBD5E1] shrink-0" />
            <span
              className={`truncate ${i === crumbs.length - 1 ? 'text-[#1A6EBD] font-semibold' : 'text-[#64748B]'}`}
            >
              {crumb}
            </span>
          </span>
        ))}
      </div>

      {/* Desktop search */}
      <div className="relative hidden md:flex items-center">
        <Search size={15} className="absolute left-3 text-[#94A3B8]" />
        <input
          type="text"
          placeholder="Search..."
          className="pl-9 pr-4 py-2 text-sm border border-[#E4E9EF] rounded-[6px] bg-[#F8FAFB] focus:outline-none focus:border-[#1A6EBD] w-52 transition-colors placeholder:text-[#94A3B8]"
        />
      </div>

      {/* Mobile search toggle */}
      <div className="flex md:hidden items-center">
        {searchOpen ? (
          <div className="relative flex items-center">
            <Search size={15} className="absolute left-3 text-[#94A3B8]" />
            <input
              autoFocus
              type="text"
              placeholder="Search..."
              className="pl-9 pr-4 py-2 text-sm border border-[#E4E9EF] rounded-[6px] bg-[#F8FAFB] focus:outline-none focus:border-[#1A6EBD] w-40 xs:w-48 transition-colors placeholder:text-[#94A3B8]"
            />
            <button
              onClick={() => setSearchOpen(false)}
              className="ml-2 p-1 text-[#64748B] hover:text-[#0F2A47]"
              aria-label="Close search"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 rounded-lg hover:bg-[#F8FAFB] transition-colors text-[#64748B]"
            aria-label="Search"
          >
            <Search size={18} />
          </button>
        )}
      </div>

      {/* Notifications */}
      <button className="relative p-2 rounded-lg hover:bg-[#F8FAFB] transition-colors shrink-0" aria-label="Notifications">
        <Bell size={18} className="text-[#64748B]" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E84040] rounded-full animate-pulse" />
      </button>

      {/* Avatar */}
      <div className="flex items-center gap-2 pl-2 border-l border-[#E4E9EF] shrink-0">
        <div className="w-8 h-8 rounded-full bg-[#1A6EBD] flex items-center justify-center text-white text-xs font-bold shrink-0">
          SA
        </div>
        <div className="hidden sm:block">
          <p className="text-xs font-bold text-[#0F2A47] leading-tight">Super Admin</p>
          <p className="text-[10px] text-[#94A3B8]">admin@medscale.io</p>
        </div>
      </div>
    </header>
  );
}

// ── Root Layout ───────────────────────────────────────────────────────────────
export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  // Track viewport width (SSR-safe: start null, set on mount)
  const [viewportWidth, setViewportWidth] = useState(null);

  // Desktop: is rail collapsed?
  const [collapsed, setCollapsed] = useState(false);

  // Mobile: is drawer open?
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    if (pathname === '/admin/login') {
      setAuthChecked(true);
      return;
    }
    try {
      const stored = localStorage.getItem('medscale_admin');
      if (!stored) {
        router.replace('/admin/login');
        return;
      }
      setAuthChecked(true);
    } catch {
      router.replace('/admin/login');
    }
  }, [pathname, router]);

  useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Auto-collapse on tablet, auto-expand on desktop
  useEffect(() => {
    if (viewportWidth === null) return;
    if (viewportWidth < TABLET_BREAKPOINT) setCollapsed(true);
    else setCollapsed(false);
  }, [viewportWidth]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleLogout = async () => {
    try {
      await adminService.logoutAdmin();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('medscale_admin');
      localStorage.removeItem('medscale_auth_token');
      router.push('/');
    }
  };

  // Login page — no shell
  if (pathname === '/admin/login') return <>{children}</>;

  // Hydration & auth guard
  if (viewportWidth === null || !authChecked) return null;

  const isMobile = viewportWidth < MOBILE_BREAKPOINT;
  const sidebarOffset = isMobile ? 0 : (collapsed ? 72 : 240);

  return (
    <div className="min-h-screen bg-[#F8FAFB]">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        isMobile={isMobile}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        handleLogout={handleLogout}
      />

      {/* Mobile overlay backdrop */}
      {isMobile && mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <TopHeader
        sidebarOffset={sidebarOffset}
        isMobile={isMobile}
        onMenuClick={() => setMobileOpen(true)}
      />

      <main
        className="pt-16 min-h-screen transition-all duration-300"
        style={{ marginLeft: sidebarOffset }}
      >
        {children}
      </main>
    </div>
  );
}