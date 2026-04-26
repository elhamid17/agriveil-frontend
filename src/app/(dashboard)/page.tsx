// src/app/(dashboard)/page.tsx
'use client';

import { useAuthStore } from '@/store/auth-store';

export default function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Bonjour, {user?.nom ?? 'Agriculteur'} 👋
      </h1>
      <p className="text-gray-500">
        Bienvenue sur votre tableau de bord Agriveil.
      </p>

      <div className="grid grid-cols-3 gap-6 mt-8">
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-sm text-gray-500">Parcelles actives</p>
          <p className="text-3xl font-bold text-green-600 mt-1">--</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-sm text-gray-500">Capteurs connectés</p>
          <p className="text-3xl font-bold text-green-600 mt-1">--</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-sm text-gray-500">Alertes en cours</p>
          <p className="text-3xl font-bold text-red-500 mt-1">--</p>
        </div>
      </div>
    </div>
  );
}