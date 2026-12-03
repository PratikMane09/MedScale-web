'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';

/**
 * Renders the public Navbar only on patient-facing and auth routes.
 * Admin and Hospital dashboard routes render their own dedicated sidebar shell.
 */
export default function ConditionalNavbar() {
  const pathname = usePathname();
  const isConsoleRoute =
    pathname?.startsWith('/admin') || pathname?.startsWith('/hospitals/dashboard');
  if (isConsoleRoute) return null;
  return <Navbar />;
}
