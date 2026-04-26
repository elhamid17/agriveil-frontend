// src/app/(dashboard)/page.tsx
'use client';

import { useState } from 'react';
import { useAuthStore } from '@/store/auth-store';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts';

const CHART_DATA = [
  { h: '00h', temp: 17, hum: 74 }, { h: '02h', temp: 16, hum: 76 },
  { h: '04h', temp: 16, hum: 77 }, { h: '06h', temp: 17, hum: 75 },
  { h: '08h', temp: 20, hum: 70 }, { h: '10h', temp: 24, hum: 65 },
  { h: '12h', temp: 28, hum: 60 }, { h: '14h', temp: 30, hum: 56 },
  { h: '16h', temp: 29, hum: 57 }, { h: '18h', temp: 26, hum: 62 },
  { h: '20h', temp: 23, hum: 66 }, { h: '22h', temp: 22, hum: 68 },
  { h: '24h', temp: 21, hum: 70 },
];

const SENSORS = [
  { icon: '🌡️', cls: 't', name: 'Temp. Blé Nord', loc: 'Parcelle A · Zone 1', val: '22.4', unit: '°c', bar: 62, color: 'var(--wheat)' },
  { icon: '💧', cls: 'h', name: 'Hum. Légumes Sud', loc: 'Parcelle C · Zone 2', val: '71', unit: '%', bar: 71, color: 'var(--sky)' },
  { icon: '🌱', cls: 's', name: 'Humidité sol Maïs', loc: 'Parcelle D · Zone 3', val: '34', unit: '%', bar: 34, color: 'var(--leaf3)' },
  { icon: '🌧️', cls: 'r', name: 'Pluviomètre', loc: 'Station centrale', val: '0.8', unit: 'mm', bar: 20, color: 'var(--sky)' },
  { icon: '☀️', cls: 'r', name: 'Luminosité', loc: 'Station centrale', val: '600', unit: 'lx', bar: 75, color: 'var(--wheat)' },
];

const ZONES = [
  { name: 'Zone A', statut: 'EN COURS', statusCls: 'on', hum: 62, active: true },
  { name: 'Zone B', statut: 'INACTIF',  statusCls: 'off', hum: 34, active: false },
  { name: 'Zone C', statut: 'PLANIFIÉ 14H', statusCls: 'sch', hum: 71, active: false },
  { name: 'Zone D', statut: 'INACTIF',  statusCls: 'off', hum: 55, active: false },
];

const ALERTES = [
  { type: 'warn', icon: '⚠️', title: 'Humidité sol faible — Zone B', meta: 'Parcelle D · Zone 3', time: '09:14' },
  { type: 'crit', icon: '🚨', title: 'Capteur C3 hors ligne', meta: 'Depuis 2h · Parcelle Est', time: '07:32' },
  { type: 'ok',   icon: '✅', title: 'Arrosage Zone A terminé', meta: '840L utilisés', time: '06:00' },
];

export default function DashboardPage() {
  const { user } = useAuthStore();
  const prenom = user?.nom?.split(' ')[0] ?? 'Jean';
  const [zones, setZones] = useState(ZONES);

  function toggleZone(i: number) {
    setZones(prev => prev.map((z, idx) => idx === i ? { ...z, active: !z.active } : z));
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      {/* PAGE HEADER */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            Bonjour, <em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--sand)' }}>{prenom}</em> 👋
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            {dateStr} · 3 parcelles actives · 12 capteurs connectés
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--border2)', background: 'transparent', color: 'var(--sand)', textTransform: 'uppercase' }}>
            📄 Rapport
          </button>
          <button style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--leaf)', background: 'var(--leaf)', color: 'var(--cream)', textTransform: 'uppercase' }}>
            💧 Arrosage Manuel
          </button>
        </div>
      </div>

      {/* KPI ROW */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px' }}>
        <KpiCard color="green" icon="🌡️" val="22.4°" label="Température moy." delta="↑ +1.2° vs hier" deltaUp />
        <KpiCard color="blue"  icon="💧" val="58%"   label="Humidité sol moy." delta="↓ -4% vs hier" deltaUp={false} />
        <KpiCard color="amber" icon="⚡" val="840L"  label="Eau utilisée aujourd'hui" delta="↑ +120L vs hier" deltaUp />
        <KpiCard color="red"   icon="🔔" val="3"     label="Alertes actives" delta="↑ +2 nouvelles" deltaUp={false} />
      </div>

      {/* CONTENT GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 300px', gap: '20px' }}>

        {/* Carte parcelles */}
        <Panel title="🗺️ Carte des parcelles" action="PLEIN ÉCRAN →">
          <MapMini />
        </Panel>

        {/* Évolution 24h */}
        <Panel title="📈 Évolution 24h" action="PLAGE →">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={CHART_DATA} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="gLeaf" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6aad7a" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6aad7a" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5b9fd4" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#5b9fd4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="h" tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} />
              <YAxis tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} />
              <Tooltip contentStyle={{ background: 'var(--clay)', border: '1px solid var(--border)', fontSize: '11px', fontFamily: 'DM Mono' }} />
              <Area type="monotone" dataKey="temp" name="Température (°C)" stroke="#6aad7a" strokeWidth={2} fill="url(#gLeaf)" />
              <Area type="monotone" dataKey="hum"  name="Humidité air (%)" stroke="#5b9fd4" strokeWidth={2} fill="url(#gWater)" />
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
            <LegendItem color="#6aad7a" label="Température (°C)" />
            <LegendItem color="#5b9fd4" label="Humidité air (%)" />
          </div>
        </Panel>

        {/* Capteurs live */}
        <Panel title="📡 Capteurs live" action="TOUS →">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {SENSORS.map((s) => (
              <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', background: 'rgba(200,168,118,0.08)', border: '1px solid var(--border)', flexShrink: 0 }}>
                  {s.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', color: 'var(--cream)', marginBottom: '2px' }}>{s.name}</div>
                  <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)' }}>{s.loc}</div>
                  <div style={{ height: '3px', background: 'rgba(200,168,118,0.1)', borderRadius: '2px', marginTop: '4px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${s.bar}%`, background: s.color, borderRadius: '2px', transition: 'width .8s' }} />
                  </div>
                </div>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '18px', fontWeight: 700, color: s.color, textAlign: 'right', whiteSpace: 'nowrap' }}>
                  {s.val}<span style={{ fontSize: '10px', color: 'rgba(200,168,118,0.4)', marginLeft: '2px' }}>{s.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* ZONES D'ARROSAGE */}
      <Panel title="💧 Zones d'arrosage" action="CONFIGURER →">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px' }}>
          {zones.map((z, i) => (
            <div key={z.name} onClick={() => toggleZone(i)} style={{
              background: z.active ? 'rgba(58,122,191,0.12)' : 'var(--clay)',
              border: `1px solid ${z.active ? 'var(--water2)' : 'var(--border)'}`,
              padding: '16px',
              cursor: 'pointer',
              position: 'relative',
              transition: 'all .2s',
            }}>
              {z.active && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, var(--water), var(--sky))' }} />}
              {/* Toggle */}
              <div style={{ position: 'absolute', top: '14px', right: '14px', width: '28px', height: '16px', background: z.active ? 'var(--water)' : 'rgba(200,168,118,0.15)', borderRadius: '8px', border: `1px solid ${z.active ? 'var(--water)' : 'var(--border)'}`, transition: 'background .2s' }}>
                <div style={{ position: 'absolute', top: '2px', left: z.active ? '14px' : '2px', width: '10px', height: '10px', background: '#fff', borderRadius: '50%', transition: 'left .2s' }} />
              </div>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: '14px', fontWeight: 700, color: 'var(--cream)', marginBottom: '4px' }}>{z.name}</div>
              <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px', color: z.statusCls === 'on' ? 'var(--water2)' : z.statusCls === 'sch' ? 'var(--wheat)' : 'rgba(200,168,118,0.4)' }}>
                ● {z.statut}
              </div>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', fontWeight: 900, color: 'var(--leaf3)', lineHeight: 1 }}>{z.hum}<span style={{ fontSize: '12px' }}>%</span></div>
              <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)', letterSpacing: '1px', marginBottom: '10px' }}>HUMIDITÉ SOL</div>
              <div style={{ height: '3px', background: 'rgba(200,168,118,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${z.hum}%`, background: 'linear-gradient(90deg, var(--leaf), var(--water2))', borderRadius: '2px' }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {/* BOTTOM GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>

        {/* Alertes */}
        <Panel title="🔔 Alertes récentes" action="TOUTES →">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {ALERTES.map((a) => (
              <div key={a.title} style={{
                display: 'flex', alignItems: 'flex-start', gap: '10px',
                padding: '10px 12px',
                background: 'var(--clay)',
                border: '1px solid var(--border)',
                borderLeft: `3px solid ${a.type === 'warn' ? 'var(--sun)' : a.type === 'crit' ? 'var(--alert)' : 'var(--leaf2)'}`,
                fontSize: '11px',
              }}>
                <span style={{ fontSize: '14px', flexShrink: 0 }}>{a.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ color: 'var(--cream)', marginBottom: '2px' }}>{a.title}</div>
                  <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.45)', letterSpacing: '1px' }}>{a.meta}</div>
                </div>
                <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.35)', whiteSpace: 'nowrap' }}>{a.time}</div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Mode kiosque preview */}
        <Panel title="🖥️ Mode Kiosque" action="OUVRIR →">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center', padding: '12px 0' }}>
            <div style={{ fontSize: '9px', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(200,168,118,0.4)' }}>Parcelle A — Zone 1</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '72px', fontWeight: 900, lineHeight: 1, color: 'var(--wheat)', filter: 'drop-shadow(0 0 20px rgba(232,201,122,0.3))' }}>
              22°
            </div>
            <div style={{ display: 'flex', gap: '24px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '22px', fontWeight: 700, color: 'var(--sky)' }}>71%</div>
                <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)', letterSpacing: '1px' }}>HUMIDITÉ</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '22px', fontWeight: 700, color: 'var(--leaf3)' }}>62%</div>
                <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)', letterSpacing: '1px' }}>SOL</div>
              </div>
            </div>
          </div>
        </Panel>

      </div>
    </>
  );
}

function KpiCard({ color, icon, val, label, delta, deltaUp }: any) {
  const colors: any = {
    green: { top: 'linear-gradient(90deg, var(--leaf), var(--leaf3))', val: 'var(--leaf3)' },
    blue:  { top: 'linear-gradient(90deg, var(--water), var(--sky))', val: 'var(--sky)' },
    amber: { top: 'linear-gradient(90deg, var(--sun), var(--wheat))', val: 'var(--wheat)' },
    red:   { top: 'linear-gradient(90deg, var(--alert), #e74c3c)', val: '#e74c3c' },
  };
  const c = colors[color];
  return (
    <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', padding: '20px', position: 'relative', overflow: 'hidden', cursor: 'pointer' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: c.top }} />
      <span style={{ fontSize: '24px', marginBottom: '10px', display: 'block' }}>{icon}</span>
      <div style={{ fontFamily: 'Fraunces, serif', fontSize: '36px', fontWeight: 900, lineHeight: 1, marginBottom: '4px', color: c.val }}>{val}</div>
      <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontSize: '10px', marginTop: '8px', color: deltaUp ? 'var(--leaf2)' : 'var(--alert)' }}>{delta}</div>
    </div>
  );
}

function Panel({ title, action, children }: any) {
  return (
    <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>{title}</div>
        {action && <span style={{ fontSize: '10px', color: 'var(--sand)', cursor: 'pointer', letterSpacing: '1px', textTransform: 'uppercase', opacity: .6 }}>{action}</span>}
      </div>
      <div style={{ padding: '20px' }}>{children}</div>
    </div>
  );
}

function MapMini() {
  return (
    <div style={{ position: 'relative', height: '240px', background: '#151008', borderRadius: '2px', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(200,168,118,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(200,168,118,0.05) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      {/* Parcelles SVG */}
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <polygon points="80,60 200,40 220,130 100,150" fill="rgba(74,124,89,0.35)" stroke="rgba(106,173,122,0.6)" strokeWidth="1.5" />
        <polygon points="220,50 340,60 330,140 210,130" fill="rgba(232,201,122,0.2)" stroke="rgba(232,201,122,0.5)" strokeWidth="1.5" />
        <polygon points="90,160 300,145 290,220 80,230" fill="rgba(58,122,191,0.2)" stroke="rgba(91,159,212,0.5)" strokeWidth="1.5" />
        {/* Labels */}
        <text x="120" y="100" fill="rgba(245,234,216,0.7)" fontSize="9" letterSpacing="1" textAnchor="middle" fontFamily="DM Mono">BLÉ NORD</text>
        <text x="272" y="100" fill="rgba(245,234,216,0.7)" fontSize="9" letterSpacing="1" textAnchor="middle" fontFamily="DM Mono">MAÏS EST</text>
        <text x="185" y="195" fill="rgba(245,234,216,0.7)" fontSize="9" letterSpacing="1" textAnchor="middle" fontFamily="DM Mono">LÉGUMES SUD — ARROSAGE ACTIF</text>
        {/* Sensor dots */}
        <circle cx="120" cy="75" r="5" fill="var(--sun)" style={{ filter: 'drop-shadow(0 0 4px var(--sun))' }} />
        <circle cx="160" cy="120" r="5" fill="var(--water2)" style={{ filter: 'drop-shadow(0 0 4px var(--water2))' }} />
        <circle cx="240" cy="80" r="5" fill="var(--leaf2)" style={{ filter: 'drop-shadow(0 0 4px var(--leaf2))' }} />
        <circle cx="200" cy="175" r="5" fill="var(--sun)" style={{ filter: 'drop-shadow(0 0 4px var(--sun))' }} />
      </svg>
      {/* Legend */}
      <div style={{ position: 'absolute', bottom: '10px', left: '10px', display: 'flex', gap: '10px', background: 'rgba(26,18,8,0.8)', padding: '6px 10px', fontSize: '9px', letterSpacing: '1px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'rgba(200,168,118,0.7)' }}><span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--sun)', display: 'inline-block' }} />Temp.</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'rgba(200,168,118,0.7)' }}><span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--water2)', display: 'inline-block' }} />Humidité</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'rgba(200,168,118,0.7)' }}><span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--leaf2)', display: 'inline-block' }} />Sol</div>
      </div>
    </div>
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