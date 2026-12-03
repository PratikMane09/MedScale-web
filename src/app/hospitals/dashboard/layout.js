'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Stethoscope,
  Building2,
  Settings,
  Bell,
  Search,
  ChevronRight,
  LogOut,
  Menu,
  X,
  HeartPulse,
} from 'lucide-react';
import hospitalService from '@/lib/api/hospitalService';

// ── Breakpoints ───────────────────────────────────────────────────────────────
const MOBILE_BREAKPOINT = 768;   // below → overlay drawer
const TABLET_BREAKPOINT = 1024;  // below → collapsed rail (icons only)

// ── Navigation Config ─────────────────────────────────────────────────────────
const NAV_SECTIONS = [
  {
    label: 'MAIN',
    items: [
      { label: 'Dashboard', href: '/hospitals/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { label: 'Doctors', href: '/hospitals/dashboard/doctors', icon: Stethoscope },
      { label: 'Profile', href: '/hospitals/dashboard/profile', icon: Building2 },
    ],
  },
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
          ? 'bg-[#1A8A92]/20 text-white border-l-[3px] border-[#1A8A92] pl-[9px]'
          : 'text-[#CBD5E1] hover:text-white hover:bg-white/5 border-l-[3px] border-transparent pl-[9px]'
        }
      `}
    >
      <Icon
        size={18}
        className={`shrink-0 ${active ? 'text-[#1A8A92]' : 'text-[#64748B] group-hover:text-[#94A3B8]'}`}
      />
      {!collapsed && <span className="truncate">{item.label}</span>}
      {!collapsed && active && (
        <ChevronRight size={14} className="ml-auto text-[#1A8A92] opacity-70" />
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
        bg-[#062D38] border-r border-white/5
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
        <div className="w-8 h-8 rounded-lg bg-[#1A8A92] flex items-center justify-center shrink-0">
          <HeartPulse size={16} className="text-white" />
        </div>

        {/* Show label: desktop expanded OR mobile drawer */}
        {(!collapsed || isMobile) && (
          <div className="overflow-hidden">
            <p className="text-white font-bold text-sm leading-tight">MedScale</p>
            <p className="text-[#64748B] text-[10px] uppercase tracking-widest">Hospital Console</p>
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
                  (item.href !== '/hospitals/dashboard' && pathname.startsWith(item.href));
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
function TopHeader({ sidebarOffset, isMobile, onMenuClick, hospitalData }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  const crumbs = pathname
    .replace('/hospitals/dashboard', '')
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
        <span className="font-semibold text-[#0F2A47] shrink-0">Hospital Admin</span>
        {crumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1.5 min-w-0">
            <ChevronRight size={14} className="text-[#CBD5E1] shrink-0" />
            <span
              className={`truncate ${i === crumbs.length - 1 ? 'text-[#1A8A92] font-semibold' : 'text-[#64748B]'}`}
            >
              {crumb}
            </span>
          </span>
        ))}
      </div>

      {/* Notifications */}
      <button className="relative p-2 rounded-lg hover:bg-[#F8FAFB] transition-colors shrink-0" aria-label="Notifications">
        <Bell size={18} className="text-[#64748B]" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E84040] rounded-full animate-pulse" />
      </button>

      {/* Avatar */}
      <div className="flex items-center gap-2 pl-2 border-l border-[#E4E9EF] shrink-0">
        <div className="w-8 h-8 rounded-full bg-[#1A8A92] flex items-center justify-center text-white text-xs font-bold shrink-0">
          HA
        </div>
        <div className="hidden sm:block">
          <p className="text-xs font-bold text-[#0F2A47] leading-tight truncate max-w-[120px]">{hospitalData?.admin?.name || 'Admin'}</p>
          <p className="text-[10px] text-[#94A3B8] truncate max-w-[120px]">{hospitalData?.hospital?.name || 'Hospital'}</p>
        </div>
      </div>
    </header>
  );
}

// ── Root Layout ───────────────────────────────────────────────────────────────
export default function HospitalAdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const [auth, setAuth] = useState(null);
  
  // Track viewport width (SSR-safe: start null, set on mount)
  const [viewportWidth, setViewportWidth] = useState(null);

  // Desktop: is rail collapsed?
  const [collapsed, setCollapsed] = useState(false);

  // Mobile: is drawer open?
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('medscale_hospital');
      if (!stored) { router.replace('/login'); return; }
      setAuth(JSON.parse(stored));
    } catch {
      router.replace('/login');
    }
  }, [router]);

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
      await hospitalService.logoutHospital();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('medscale_hospital');
      localStorage.removeItem('medscale_auth_token');
      router.push('/');
    }
  };

  // Hydration guard: don't render layout until we know viewport
  if (viewportWidth === null || !auth) return null;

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
        hospitalData={auth}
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
