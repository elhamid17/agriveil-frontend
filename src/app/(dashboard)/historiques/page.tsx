// src/app/(dashboard)/historiques/page.tsx
'use client';

import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const MOCK_DATA = [
  { heure: '00h', temperature: 18, humidite: 72, humidite_sol: 55 },
  { heure: '02h', temperature: 17, humidite: 74, humidite_sol: 53 },
  { heure: '04h', temperature: 16, humidite: 76, humidite_sol: 51 },
  { heure: '06h', temperature: 17, humidite: 75, humidite_sol: 62 },
  { heure: '08h', temperature: 20, humidite: 70, humidite_sol: 60 },
  { heure: '10h', temperature: 25, humidite: 65, humidite_sol: 57 },
  { heure: '12h', temperature: 30, humidite: 58, humidite_sol: 53 },
  { heure: '14h', temperature: 33, humidite: 54, humidite_sol: 48 },
  { heure: '16h', temperature: 31, humidite: 56, humidite_sol: 45 },
  { heure: '18h', temperature: 27, humidite: 61, humidite_sol: 43 },
  { heure: '20h', temperature: 23, humidite: 66, humidite_sol: 41 },
  { heure: '22h', temperature: 20, humidite: 70, humidite_sol: 40 },
];

const PARCELLES = ['Parcelle A — Blé Nord', 'Parcelle C — Légumes Sud', 'Parcelle D — Maïs Est'];
const PERIODES  = ["Aujourd'hui", '7 derniers jours', '30 derniers jours'];

const tooltipStyle = {
  contentStyle: {
    background: 'var(--clay)',
    border: '1px solid rgba(200,168,118,0.2)',
    fontSize: '11px',
    fontFamily: 'DM Mono, monospace',
    color: 'var(--cream)',
  },
};

export default function HistoriquesPage() {
  const [parcelle, setParcelle] = useState(PARCELLES[0]);
  const [periode, setPeriode]   = useState(PERIODES[0]);

  return (
    <>
      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            Historiques
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            Données climatiques et du sol
          </div>
        </div>

        {/* Filtres */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <select
            value={parcelle}
            onChange={e => setParcelle(e.target.value)}
            style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', background: 'var(--clay)', border: '1px solid var(--border2)', color: 'var(--sand)', padding: '8px 12px', outline: 'none', cursor: 'pointer' }}
          >
            {PARCELLES.map(p => <option key={p}>{p}</option>)}
          </select>
          <select
            value={periode}
            onChange={e => setPeriode(e.target.value)}
            style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', background: 'var(--clay)', border: '1px solid var(--border2)', color: 'var(--sand)', padding: '8px 12px', outline: 'none', cursor: 'pointer' }}
          >
            {PERIODES.map(p => <option key={p}>{p}</option>)}
          </select>
          <button style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--border2)', background: 'transparent', color: 'var(--sand)', textTransform: 'uppercase' }}>
            📄 Exporter
          </button>
        </div>
      </div>

      {/* KPI rapides */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px' }}>
        {[
          { label: 'Temp. moy.',    val: '24.3°', color: 'var(--wheat)',  icon: '🌡️' },
          { label: 'Hum. air moy.', val: '65%',   color: 'var(--sky)',    icon: '💧' },
          { label: 'Hum. sol moy.', val: '51%',   color: 'var(--leaf3)', icon: '🌱' },
          { label: 'Eau utilisée',  val: '840L',  color: 'var(--water2)',icon: '⚡' },
        ].map(k => (
          <div key={k.label} style={{ background: 'var(--earth)', border: '1px solid var(--border)', padding: '16px' }}>
            <span style={{ fontSize: '18px' }}>{k.icon}</span>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '28px', fontWeight: 900, color: k.color, lineHeight: 1, margin: '8px 0 4px' }}>{k.val}</div>
            <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase' }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Graphique Température & Humidité air */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>🌡️ Température & Humidité air</div>
          <span style={{ fontSize: '10px', color: 'var(--sand)', opacity: .6, letterSpacing: '1px' }}>{parcelle}</span>
        </div>
        <div style={{ padding: '20px' }}>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_DATA} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="gTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#e8c97a" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#e8c97a" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gHum" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#5b9fd4" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#5b9fd4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="heure" tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} />
                <YAxis tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} />
                <Tooltip {...tooltipStyle} />
                <Area type="monotone" dataKey="temperature" name="Température (°C)" stroke="#e8c97a" strokeWidth={2} fill="url(#gTemp)" />
                <Area type="monotone" dataKey="humidite"    name="Humidité air (%)" stroke="#5b9fd4" strokeWidth={2} fill="url(#gHum)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', gap: '20px', marginTop: '12px' }}>
            <LegendItem color="#e8c97a" label="Température (°C)" />
            <LegendItem color="#5b9fd4" label="Humidité air (%)" />
          </div>
        </div>
      </div>

      {/* Graphique Humidité sol */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>🌱 Humidité du sol</div>
          <span style={{ fontSize: '10px', color: 'var(--sand)', opacity: .6, letterSpacing: '1px' }}>{parcelle}</span>
        </div>
        <div style={{ padding: '20px' }}>
          <div style={{ width: '100%', height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_DATA} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                <XAxis dataKey="heure" tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} />
                <YAxis tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} domain={[30, 70]} />
                <Tooltip {...tooltipStyle} />
                <Line type="monotone" dataKey="humidite_sol" name="Humidité sol (%)" stroke="#9dd4a8" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', gap: '20px', marginTop: '12px' }}>
            <LegendItem color="#9dd4a8" label="Humidité sol (%)" />
          </div>
        </div>
      </div>
    </>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: 'rgba(200,168,118,0.6)' }}>
      <div style={{ width: '20px', height: '2px', background: color }} />
      {label}
    </div>
  );
}