// src/app/(dashboard)/layout.tsx
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';

const navItems = [
  { href: '/',            label: '🏠 Dashboard'   },
  { href: '/parcelles',   label: '🌾 Parcelles'    },
  { href: '/capteurs',    label: '📡 Capteurs'     },
  { href: '/arrosage',    label: '💧 Arrosage'     },
  { href: '/historiques', label: '📜 Historiques'  },
  { href: '/alertes',     label: '🚨 Alertes'      },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  function handleLogout() {
    logout();
    router.push('/login');
  }

  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-green-800 text-white flex flex-col">
        <div className="p-6 border-b border-green-700">
          <h1 className="text-xl font-bold">🌱 Agriveil</h1>
          <p className="text-green-300 text-sm mt-1 truncate">
            {user?.nom ?? 'Agriculteur'}
          </p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center px-3 py-2 rounded-lg text-sm transition ${
                pathname === item.href
                  ? 'bg-green-600 text-white font-semibold'
                  : 'text-green-100 hover:bg-green-700'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-green-700">
          <button
            onClick={handleLogout}
            className="w-full text-left text-sm text-green-300 hover:text-white transition"
          >
            🚪 Se déconnecter
          </button>
        </div>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 overflow-y-auto p-8">
        {children}
      </main>

    </div>
  );
}