// src/app/(dashboard)/arrosage/page.tsx
'use client';

import { useState } from 'react';

const MOCK_REGLES = [
  {
    id: '1',
    nom: 'Arrosage matinal Nord',
    parcelle: 'Parcelle Nord',
    heure: '06:00',
    duree: 30,
    condition: 'Humidité sol < 40%',
    active: true,
  },
  {
    id: '2',
    nom: 'Arrosage soir Sud',
    parcelle: 'Parcelle Sud',
    heure: '19:00',
    duree: 20,
    condition: 'Toujours',
    active: true,
  },
  {
    id: '3',
    nom: 'Arrosage urgence Est',
    parcelle: 'Parcelle Est',
    heure: '12:00',
    duree: 15,
    condition: 'Température > 35°C',
    active: false,
  },
];

export default function ArrosagePage() {
  const [regles, setRegles] = useState(MOCK_REGLES);

  function toggleRegle(id: string) {
    setRegles((prev) =>
      prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r))
    );
  }

  return (
    <div>
      {/* En-tête */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">💧 Arrosage Automatique</h1>
          <p className="text-gray-500 text-sm mt-1">
            {regles.filter((r) => r.active).length} règles actives
            · {regles.filter((r) => !r.active).length} inactives
          </p>
        </div>
        <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
          + Nouvelle règle
        </button>
      </div>

      {/* Liste des règles */}
      <div className="grid grid-cols-1 gap-4">
        {regles.map((regle) => (
          <div
            key={regle.id}
            className={`bg-white rounded-xl shadow p-6 flex items-center justify-between border-l-4 ${
              regle.active ? 'border-green-500' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-2xl">
                💧
              </div>
              <div>
                <h2 className="font-semibold text-gray-800">{regle.nom}</h2>
                <p className="text-sm text-gray-500">
                  {regle.parcelle} · {regle.heure} · {regle.duree} min
                </p>
                <p className="text-xs text-blue-500 mt-1">
                  Condition : {regle.condition}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Toggle actif/inactif */}
              <button
                onClick={() => toggleRegle(regle.id)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  regle.active ? 'bg-green-500' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                    regle.active ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>

              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                regle.active
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100 text-gray-500'
              }`}>
                {regle.active ? 'active' : 'inactive'}
              </span>

              <button className="text-sm text-green-600 hover:text-green-800 font-medium transition">
                Modifier →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}