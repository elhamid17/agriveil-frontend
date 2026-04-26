// src/app/(dashboard)/parcelles/page.tsx
'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const ParcelleMap = dynamic(() => import('@/components/map/ParcelleMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-96 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
      Chargement de la carte...
    </div>
  ),
});

const MOCK_PARCELLES = [
  { id: '1', nom: 'Parcelle Nord', surface: 4.5, culture: 'Maïs', statut: 'active' },
  { id: '2', nom: 'Parcelle Sud', surface: 2.8, culture: 'Blé', statut: 'active' },
  { id: '3', nom: 'Parcelle Est', surface: 6.1, culture: 'Tournesol', statut: 'inactive' },
];

const STATUT_COLORS: Record<string, string> = {
  active: 'bg-green-100 text-green-700',
  inactive: 'bg-gray-100 text-gray-500',
};

export default function ParcellesPage() {
  const [parcelles] = useState(MOCK_PARCELLES);

  return (
    <div>
      {/* En-tête */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🌾 Mes Parcelles</h1>
          <p className="text-gray-500 text-sm mt-1">
            {parcelles.length} parcelles enregistrées
          </p>
        </div>
        <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
          + Ajouter une parcelle
        </button>
      </div>

      {/* Carte Mapbox */}
      <div className="mb-6">
        <ParcelleMap />
      </div>

      {/* Liste des parcelles */}
      <div className="grid grid-cols-1 gap-4">
        {parcelles.map((parcelle) => (
          <div
            key={parcelle.id}
            className="bg-white rounded-xl shadow p-6 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">
                🌱
              </div>
              <div>
                <h2 className="font-semibold text-gray-800">{parcelle.nom}</h2>
                <p className="text-sm text-gray-500">
                  {parcelle.culture} · {parcelle.surface} ha
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${STATUT_COLORS[parcelle.statut]}`}>
                {parcelle.statut}
              </span>
              <button className="text-sm text-green-600 hover:text-green-800 font-medium transition">
                Voir →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}