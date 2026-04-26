// src/app/(dashboard)/historiques/page.tsx
'use client';

import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const MOCK_DATA = [
  { heure: '00:00', temperature: 18, humidite: 72, humidite_sol: 55 },
  { heure: '02:00', temperature: 17, humidite: 74, humidite_sol: 53 },
  { heure: '04:00', temperature: 16, humidite: 76, humidite_sol: 51 },
  { heure: '06:00', temperature: 17, humidite: 75, humidite_sol: 62 },
  { heure: '08:00', temperature: 20, humidite: 70, humidite_sol: 60 },
  { heure: '10:00', temperature: 25, humidite: 65, humidite_sol: 57 },
  { heure: '12:00', temperature: 30, humidite: 58, humidite_sol: 53 },
  { heure: '14:00', temperature: 33, humidite: 54, humidite_sol: 48 },
  { heure: '16:00', temperature: 31, humidite: 56, humidite_sol: 45 },
  { heure: '18:00', temperature: 27, humidite: 61, humidite_sol: 43 },
  { heure: '20:00', temperature: 23, humidite: 66, humidite_sol: 41 },
  { heure: '22:00', temperature: 20, humidite: 70, humidite_sol: 40 },
];

const PARCELLES = ['Parcelle Nord', 'Parcelle Sud', 'Parcelle Est'];

export default function HistoriquesPage() {
  const [parcelle, setParcelle] = useState('Parcelle Nord');
  const [periode, setPeriode] = useState('aujourd\'hui');

  return (
    <div>
      {/* En-tête */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📜 Historiques</h1>
          <p className="text-gray-500 text-sm mt-1">
            Données climatiques et du sol
          </p>
        </div>

        {/* Filtres */}
        <div className="flex gap-3">
          <select
            value={parcelle}
            onChange={(e) => setParcelle(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {PARCELLES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>

          <select
            value={periode}
            onChange={(e) => setPeriode(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option>aujourd'hui</option>
            <option>7 derniers jours</option>
            <option>30 derniers jours</option>
          </select>
        </div>
      </div>

      {/* Graphique Température & Humidité air */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="font-semibold text-gray-700 mb-4">
          🌡️ Température & Humidité air — {parcelle}
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={MOCK_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="heure" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="temperature"
              name="Température (°C)"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="humidite"
              name="Humidité air (%)"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Graphique Humidité sol */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold text-gray-700 mb-4">
          🌱 Humidité du sol — {parcelle}
        </h2>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={MOCK_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="heure" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} domain={[30, 70]} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="humidite_sol"
              name="Humidité sol (%)"
              stroke="#16a34a"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}