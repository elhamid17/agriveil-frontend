// src/app/(dashboard)/layout.tsx
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/auth-store';

const NAV_MAIN = [
  { href: '/',            icon: '⬡', label: 'Vue générale' },
  { href: '/parcelles',   icon: '🗺️', label: 'Mes parcelles' },
  { href: '/capteurs',    icon: '📡', label: 'Capteurs', badge: '12', badgeOk: true },
  { href: '/arrosage',    icon: '💧', label: 'Arrosage' },
  { href: '/historiques', icon: '📊', label: 'Historiques' },
  { href: '/alertes',     icon: '🔔', label: 'Alertes', badge: '3', badgeOk: false },
];

const NAV_CONFIG = [
  { href: '/arrosage',    icon: '⚙️', label: 'Règles auto' },
  { href: '/historiques', icon: '📅', label: 'Planification' },
  { href: '/',            icon: '👥', label: 'Équipe' },
  { href: '/',            icon: '🔑', label: 'Accès & Rôles' },
];

const NAV_SYSTEM = [
  { href: '/', icon: '🖥️', label: 'Mode Kiosque' },
  { href: '/', icon: '📦', label: 'Exports' },
];

type NavItemData = {
  href: string;
  icon: string;
  label: string;
  badge?: string;
  badgeOk?: boolean;
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setSidebarOpen(false);
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fermer sidebar quand on navigue sur mobile
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  function handleLogout() {
    logout();
    router.push('/login');
  }

  const initiales = user?.email
    ? user.email.slice(0, 2).toUpperCase()
    : 'AG';

  const sidebarContent = (
    <>
      <SidebarSection label="Navigation" />
      {NAV_MAIN.map((item) => (
        <NavItem key={item.href + item.label} item={item} active={pathname === item.href} />
      ))}
      <SidebarSection label="Configuration" />
      {NAV_CONFIG.map((item) => (
        <NavItem key={item.label} item={item} active={false} />
      ))}
      <SidebarSection label="Système" />
      {NAV_SYSTEM.map((item) => (
        <NavItem key={item.label} item={item} active={false} />
      ))}

      {/* Weather mini */}
      <div style={{ marginTop: 'auto', padding: '20px', borderTop: '1px solid var(--border)' }}>
        <div style={{ background: 'rgba(58,122,191,0.1)', border: '1px solid rgba(58,122,191,0.25)', padding: '12px', fontSize: '11px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span>⛅</span>
            <div>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: '28px', fontWeight: 700, color: 'var(--sky)', lineHeight: 1 }}>22°</div>
              <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.6)' }}>Partiellement nuageux</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
            <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.55)' }}>Vent <span style={{ color: 'var(--sand)' }}>12 km/h</span></div>
            <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.55)' }}>Pluie <span style={{ color: 'var(--sand)' }}>0%</span></div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '240px 1fr', gridTemplateRows: '64px 1fr', minHeight: '100vh' }}>

      {/* TOPBAR */}
      <header style={{
        gridColumn: '1/-1',
        background: 'rgba(26,18,8,0.95)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        gap: '16px',
        backdropFilter: 'blur(12px)',
        zIndex: 100,
      }}>
        {/* Hamburger sur mobile */}
        {isMobile && (
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--sand)', padding: '6px 10px', cursor: 'pointer', fontSize: '16px', flexShrink: 0 }}
          >
            {sidebarOpen ? '✕' : '☰'}
          </button>
        )}

        {/* Logo */}
        <div style={{ fontFamily: 'Fraunces, serif', fontSize: '20px', fontWeight: 900, color: 'var(--wheat)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '30px', height: '30px', border: '2px solid var(--leaf2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}>
            🌿
          </div>
          {!isMobile && 'Agriveil'}
        </div>

        {/* Center */}
        {!isMobile && (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '20px', justifyContent: 'center' }}>
            <span style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Dashboard / <span style={{ color: 'var(--sand)' }}>Vue Générale</span>
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--leaf2)', background: 'rgba(74,124,89,0.15)', border: '1px solid rgba(74,124,89,0.3)', padding: '4px 12px' }}>
              <span style={{ width: '6px', height: '6px', background: 'var(--leaf2)', borderRadius: '50%', display: 'inline-block' }} />
              Temps réel
            </div>
          </div>
        )}

        {isMobile && <div style={{ flex: 1 }} />}

        {/* Right */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {!isMobile && (
            <select style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', background: 'var(--clay)', border: '1px solid var(--border2)', color: 'var(--sand)', padding: '6px 12px', cursor: 'pointer', outline: 'none' }}>
              <option>🌾 {user?.email ?? 'Ferme'}</option>
            </select>
          )}
          <div
            onClick={handleLogout}
            style={{ width: '32px', height: '32px', background: 'var(--bark)', border: '1px solid var(--border2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: 'var(--wheat)', cursor: 'pointer' }}
            title="Se déconnecter"
          >
            {initiales}
          </div>
        </div>
      </header>

      {/* SIDEBAR — Desktop */}
      {!isMobile && (
        <nav style={{ background: 'var(--earth)', borderRight: '1px solid var(--border)', padding: '28px 0', display: 'flex', flexDirection: 'column', gap: '2px', overflowY: 'auto' }}>
          {sidebarContent}
        </nav>
      )}

      {/* SIDEBAR — Mobile (overlay) */}
      {isMobile && sidebarOpen && (
        <>
          {/* Overlay */}
          <div
            onClick={() => setSidebarOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 200, top: '64px' }}
          />
          {/* Drawer */}
          <nav style={{
            position: 'fixed', top: '64px', left: 0, bottom: 0,
            width: '240px',
            background: 'var(--earth)',
            borderRight: '1px solid var(--border)',
            display: 'flex', flexDirection: 'column', gap: '2px',
            overflowY: 'auto',
            zIndex: 300,
          }}>
            {sidebarContent}
          </nav>
        </>
      )}

      {/* MAIN */}
      <main style={{ overflowY: 'auto', padding: isMobile ? '16px' : '28px 32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {children}
      </main>
    </div>
  );
}

function SidebarSection({ label }: { label: string }) {
  return (
    <div style={{ fontSize: '9px', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(200,168,118,0.35)', padding: '16px 20px 6px', marginTop: '8px' }}>
      {label}
    </div>
  );
}

function NavItem({ item, active }: { item: NavItemData; active: boolean }) {
  return (
    <Link href={item.href} style={{
      display: 'flex', alignItems: 'center', gap: '12px',
      padding: '10px 20px', fontSize: '12px',
      color: active ? 'var(--wheat)' : 'rgba(245,234,216,0.55)',
      textDecoration: 'none',
      borderLeft: `2px solid ${active ? 'var(--leaf2)' : 'transparent'}`,
      background: active ? 'rgba(200,168,118,0.1)' : 'transparent',
      transition: 'all .2s',
    }}>
      <span style={{ fontSize: '16px', width: '20px', textAlign: 'center' }}>{item.icon}</span>
      <span style={{ flex: 1 }}>{item.label}</span>
      {item.badge && (
        <span style={{
          fontSize: '9px',
          background: item.badgeOk ? 'rgba(74,124,89,0.4)' : 'var(--alert)',
          color: item.badgeOk ? 'var(--leaf3)' : '#fff',
          padding: '2px 6px', borderRadius: '2px',
        }}>
          {item.badge}
        </span>
      )}
    </Link>
  );
}
