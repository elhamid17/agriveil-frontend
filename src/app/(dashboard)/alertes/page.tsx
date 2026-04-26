// src/app/(dashboard)/alertes/page.tsx
'use client';

import { useState } from 'react';

const MOCK_ALERTES = [
  {
    id: '1',
    titre: 'Humidité sol critique',
    message: 'La parcelle Nord a une humidité sol inférieure à 20%.',
    parcelle: 'Parcelle Nord',
    type: 'danger',
    date: '2026-04-26 06:32',
    lue: false,
  },
  {
    id: '2',
    titre: 'Température élevée',
    message: 'Température supérieure à 38°C détectée sur la Parcelle Est.',
    parcelle: 'Parcelle Est',
    type: 'warning',
    date: '2026-04-26 05:15',
    lue: false,
  },
  {
    id: '3',
    titre: 'Capteur C3 déconnecté',
    message: 'Le capteur C3 ne répond plus depuis 2 heures.',
    parcelle: 'Parcelle Est',
    type: 'danger',
    date: '2026-04-25 22:10',
    lue: true,
  },
  {
    id: '4',
    titre: 'Arrosage complété',
    message: 'L\'arrosage matinal de la Parcelle Sud s\'est terminé avec succès.',
    parcelle: 'Parcelle Sud',
    type: 'info',
    date: '2026-04-25 06:45',
    lue: true,
  },
];

const TYPE_STYLES: Record<string, { bg: string; badge: string; icon: string }> = {
  danger:  { bg: 'border-red-400',    badge: 'bg-red-100 text-red-600',     icon: '🚨' },
  warning: { bg: 'border-yellow-400', badge: 'bg-yellow-100 text-yellow-700', icon: '⚠️' },
  info:    { bg: 'border-blue-400',   badge: 'bg-blue-100 text-blue-600',   icon: 'ℹ️' },
};

export default function AlertesPage() {
  const [alertes, setAlertes] = useState(MOCK_ALERTES);

  function marquerLue(id: string) {
    setAlertes((prev) =>
      prev.map((a) => (a.id === id ? { ...a, lue: true } : a))
    );
  }

  function toutMarquerLu() {
    setAlertes((prev) => prev.map((a) => ({ ...a, lue: true })));
  }

  const nonLues = alertes.filter((a) => !a.lue).length;

  return (
    <div>
      {/* En-tête */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">🚨 Alertes</h1>
          <p className="text-gray-500 text-sm mt-1">
            {nonLues} non lue{nonLues > 1 ? 's' : ''}
            · {alertes.length} au total
          </p>
        </div>
        {nonLues > 0 && (
          <button
            onClick={toutMarquerLu}
            className="text-sm text-green-600 hover:text-green-800 font-medium transition"
          >
            ✓ Tout marquer comme lu
          </button>
        )}
      </div>

      {/* Liste des alertes */}
      <div className="grid grid-cols-1 gap-4">
        {alertes.map((alerte) => {
          const style = TYPE_STYLES[alerte.type];
          return (
            <div
              key={alerte.id}
              className={`bg-white rounded-xl shadow p-6 flex items-start justify-between border-l-4 ${style.bg} ${
                !alerte.lue ? 'opacity-100' : 'opacity-60'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="text-2xl mt-1">{style.icon}</div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="font-semibold text-gray-800">{alerte.titre}</h2>
                    {!alerte.lue && (
                      <span className="w-2 h-2 bg-red-500 rounded-full inline-block" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{alerte.message}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {alerte.parcelle} · {alerte.date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 ml-4">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${style.badge}`}>
                  {alerte.type}
                </span>
                {!alerte.lue && (
                  <button
                    onClick={() => marquerLue(alerte.id)}
                    className="text-xs text-gray-400 hover:text-green-600 transition"
                  >
                    ✓ Lu
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}