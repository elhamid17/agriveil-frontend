// src/app/(dashboard)/capteurs/page.tsx
'use client';

import { useState } from 'react';

const MOCK_CAPTEURS = [
  {
    id: '1',
    nom: 'Capteur A1',
    parcelle: 'Parcelle Nord',
    type: 'Température / Humidité',
    valeur: '24°C · 68%',
    statut: 'connecté',
    batterie: 85,
  },
  {
    id: '2',
    nom: 'Capteur B2',
    parcelle: 'Parcelle Sud',
    type: 'Humidité sol',
    valeur: '42%',
    statut: 'connecté',
    batterie: 52,
  },
  {
    id: '3',
    nom: 'Capteur C3',
    parcelle: 'Parcelle Est',
    type: 'Température / Humidité',
    valeur: '--',
    statut: 'déconnecté',
    batterie: 12,
  },
];

const STATUT_COLORS: Record<string, string> = {
  'connecté': 'bg-green-100 text-green-700',
  'déconnecté': 'bg-red-100 text-red-600',
};

function BatterieBar({ niveau }: { niveau: number }) {
  const color =
    niveau > 50 ? 'bg-green-500' :
    niveau > 20 ? 'bg-yellow-400' :
    'bg-red-500';

  return (
    <div className="flex items-center gap-2">
      <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${niveau}%` }}
        />
      </div>
      <span className="text-xs text-gray-500">{niveau}%</span>
    </div>
  );
}

export default function CapteursPage() {
  const [capteurs] = useState(MOCK_CAPTEURS);

  return (
    <div>
      {/* En-tête */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📡 Mes Capteurs</h1>
          <p className="text-gray-500 text-sm mt-1">
            {capteurs.filter(c => c.statut === 'connecté').length} connectés
            · {capteurs.filter(c => c.statut === 'déconnecté').length} déconnectés
          </p>
        </div>
        <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
          + Ajouter un capteur
        </button>
      </div>

      {/* Liste des capteurs */}
      <div className="grid grid-cols-1 gap-4">
        {capteurs.map((capteur) => (
          <div
            key={capteur.id}
            className="bg-white rounded-xl shadow p-6 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-2xl">
                📡
              </div>
              <div>
                <h2 className="font-semibold text-gray-800">{capteur.nom}</h2>
                <p className="text-sm text-gray-500">
                  {capteur.type} · {capteur.parcelle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-8">
              {/* Valeur en temps réel */}
              <div className="text-center">
                <p className="text-xs text-gray-400 mb-1">Valeur</p>
                <p className="font-semibold text-gray-700">{capteur.valeur}</p>
              </div>

              {/* Batterie */}
              <div>
                <p className="text-xs text-gray-400 mb-1">Batterie</p>
                <BatterieBar niveau={capteur.batterie} />
              </div>

              {/* Statut */}
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${STATUT_COLORS[capteur.statut]}`}>
                {capteur.statut}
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