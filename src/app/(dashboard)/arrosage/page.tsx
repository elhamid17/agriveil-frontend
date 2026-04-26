// src/app/(dashboard)/arrosage/page.tsx
'use client';

import { useState } from 'react';

const MOCK_REGLES = [
  { id: '1', nom: 'Arrosage matinal Blé Nord',   parcelle: 'Parcelle A · Zone 1', heure: '06:00', duree: 30, condition: 'Humidité sol < 40%', active: true,  eau: 840 },
  { id: '2', nom: 'Arrosage soir Légumes Sud',   parcelle: 'Parcelle C · Zone 2', heure: '19:00', duree: 20, condition: 'Toujours',            active: true,  eau: 560 },
  { id: '3', nom: 'Arrosage urgence Maïs Est',   parcelle: 'Parcelle D · Zone 3', heure: '12:00', duree: 15, condition: 'Température > 35°C',  active: false, eau: 420 },
  { id: '4', nom: 'Irrigation nocturne Nord',    parcelle: 'Parcelle A · Zone 2', heure: '02:00', duree: 45, condition: 'Humidité sol < 35%',  active: false, eau: 1200 },
];

const SCHEDULE = [
  { time: '06:00', zone: 'Zone A — Blé Nord',    dur: '30 MIN · 840L', tag: 'next',   tagLabel: 'PROCHAIN' },
  { time: '12:00', zone: 'Zone D — Maïs Est',    dur: '15 MIN · 420L', tag: 'auto',   tagLabel: 'AUTO' },
  { time: '19:00', zone: 'Zone C — Légumes Sud', dur: '20 MIN · 560L', tag: 'auto',   tagLabel: 'AUTO' },
  { time: '02:00', zone: 'Zone A — Blé Nord',    dur: '45 MIN · 1200L', tag: 'manual', tagLabel: 'MANUEL' },
];

export default function ArrosagePage() {
  const [regles, setRegles] = useState(MOCK_REGLES);

  function toggleRegle(id: string) {
    setRegles(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
  }

  const actives = regles.filter(r => r.active).length;

  return (
    <>
      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            Arrosage Automatique
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            {actives} règles actives · {regles.length} au total
          </div>
        </div>
        <button style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--leaf)', background: 'var(--leaf)', color: 'var(--cream)', textTransform: 'uppercase' }}>
          + Nouvelle règle
        </button>
      </div>

      {/* Grille principale */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '20px' }}>

        {/* Règles d'arrosage */}
        <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>⚙️ Règles configurées</div>
          </div>
          <div style={{ padding: '0 20px' }}>
            {regles.map((r, i) => (
              <div key={r.id} style={{
                display: 'flex', alignItems: 'center', gap: '16px',
                padding: '18px 0',
                borderBottom: i < regles.length - 1 ? '1px solid var(--border)' : 'none',
                borderLeft: `3px solid ${r.active ? 'var(--water2)' : 'transparent'}`,
                paddingLeft: r.active ? '13px' : '0',
                marginLeft: r.active ? '-20px' : '0',
                paddingRight: '0',
                transition: 'all .2s',
              }}>
                {/* Icône */}
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', background: r.active ? 'rgba(58,122,191,0.15)' : 'rgba(200,168,118,0.08)', border: `1px solid ${r.active ? 'rgba(58,122,191,0.3)' : 'var(--border)'}`, flexShrink: 0 }}>
                  💧
                </div>

                {/* Infos */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', color: 'var(--cream)', marginBottom: '3px' }}>{r.nom}</div>
                  <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)', marginBottom: '2px' }}>{r.parcelle} · {r.heure} · {r.duree} min · {r.eau}L</div>
                  <div style={{ fontSize: '10px', color: 'var(--sky)' }}>Condition : {r.condition}</div>
                </div>

                {/* Toggle */}
                <div
                  onClick={() => toggleRegle(r.id)}
                  style={{ width: '36px', height: '20px', background: r.active ? 'var(--water)' : 'rgba(200,168,118,0.15)', borderRadius: '10px', border: `1px solid ${r.active ? 'var(--water)' : 'var(--border)'}`, cursor: 'pointer', position: 'relative', transition: 'background .2s', flexShrink: 0 }}
                >
                  <div style={{ position: 'absolute', top: '3px', left: r.active ? '17px' : '3px', width: '12px', height: '12px', background: '#fff', borderRadius: '50%', transition: 'left .2s' }} />
                </div>

                {/* Statut */}
                <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', padding: '4px 10px', background: r.active ? 'rgba(58,122,191,0.15)' : 'rgba(200,168,118,0.05)', color: r.active ? 'var(--sky)' : 'rgba(200,168,118,0.35)', border: `1px solid ${r.active ? 'rgba(58,122,191,0.3)' : 'var(--border)'}`, minWidth: '80px', textAlign: 'center' }}>
                  ● {r.active ? 'ACTIF' : 'INACTIF'}
                </div>

                <span style={{ fontSize: '12px', color: 'var(--sand)', opacity: .6, cursor: 'pointer', flexShrink: 0 }}>Modifier →</span>
              </div>
            ))}
          </div>
        </div>

        {/* Planning du jour */}
        <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>📅 Planning du jour</div>
          </div>
          <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {SCHEDULE.map((s, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '10px 14px',
                background: 'var(--clay)',
                border: `1px solid ${s.tag === 'next' ? 'var(--leaf)' : 'var(--border)'}`,
                cursor: 'pointer',
              }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '18px', fontWeight: 700, color: 'var(--wheat)', minWidth: '50px' }}>{s.time}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '11px', color: 'var(--cream)', marginBottom: '2px' }}>{s.zone}</div>
                  <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>{s.dur}</div>
                </div>
                <div style={{
                  fontSize: '9px', padding: '3px 8px', textTransform: 'uppercase', letterSpacing: '1px',
                  background: s.tag === 'auto' ? 'rgba(74,124,89,0.2)' : s.tag === 'next' ? 'rgba(58,122,191,0.2)' : 'rgba(200,168,118,0.15)',
                  color: s.tag === 'auto' ? 'var(--leaf3)' : s.tag === 'next' ? 'var(--sky)' : 'var(--sand)',
                }}>
                  {s.tagLabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}