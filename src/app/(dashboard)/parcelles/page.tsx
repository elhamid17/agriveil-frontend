// src/app/(dashboard)/parcelles/page.tsx
'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const ParcelleMap = dynamic(() => import('@/components/map/ParcelleMap'), {
  ssr: false,
  loading: () => (
    <div style={{ width: '100%', height: '450px', background: '#151008', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px', letterSpacing: '2px' }}>
      CHARGEMENT DE LA CARTE...
    </div>
  ),
});

const MOCK_PARCELLES = [
  { id: '1', nom: 'Blé Nord',      surface: 4.5, culture: 'Blé',       statut: 'active',   capteurs: 5, humidite: 71 },
  { id: '2', nom: 'Maïs Est',      surface: 2.8, culture: 'Maïs',      statut: 'active',   capteurs: 4, humidite: 58 },
  { id: '3', nom: 'Légumes Sud',   surface: 6.1, culture: 'Légumes',   statut: 'active',   capteurs: 3, humidite: 62 },
  { id: '4', nom: 'Parcelle Est',  surface: 3.2, culture: 'Tournesol', statut: 'inactive', capteurs: 0, humidite: 34 },
];

export default function ParcellesPage() {
  const [parcelles] = useState(MOCK_PARCELLES);

  return (
    <>
      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            Mes Parcelles
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            {parcelles.filter(p => p.statut === 'active').length} actives · {parcelles.length} au total
          </div>
        </div>
        <button style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--leaf)', background: 'var(--leaf)', color: 'var(--cream)', textTransform: 'uppercase' }}>
          + Nouvelle parcelle
        </button>
      </div>

      {/* Carte Mapbox */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>🗺️ Carte satellite</div>
          <span style={{ fontSize: '10px', color: 'var(--sand)', cursor: 'pointer', letterSpacing: '1px', textTransform: 'uppercase', opacity: .6 }}>PLEIN ÉCRAN →</span>
        </div>
        <div style={{ padding: '20px' }}>
          <ParcelleMap />
        </div>
      </div>

      {/* Liste */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>🌾 Liste des parcelles</div>
        </div>
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '0' }}>
          {parcelles.map((p) => (
            <div key={p.id} style={{
              display: 'flex', alignItems: 'center', gap: '20px',
              padding: '16px 0',
              borderBottom: '1px solid var(--border)',
              cursor: 'pointer',
            }}>
              {/* Couleur statut */}
              <div style={{ width: '4px', height: '48px', background: p.statut === 'active' ? 'var(--leaf2)' : 'rgba(200,168,118,0.2)', borderRadius: '2px', flexShrink: 0 }} />

              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '16px', fontWeight: 700, color: 'var(--cream)', marginBottom: '4px' }}>{p.nom}</div>
                <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)' }}>{p.culture} · {p.surface} ha · {p.capteurs} capteurs</div>
              </div>

              {/* Humidité */}
              <div style={{ textAlign: 'center', minWidth: '80px' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', fontWeight: 900, color: 'var(--leaf3)', lineHeight: 1 }}>{p.humidite}%</div>
                <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)', letterSpacing: '1px', textTransform: 'uppercase' }}>Humidité sol</div>
              </div>

              {/* Statut */}
              <div style={{
                fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', padding: '4px 10px',
                background: p.statut === 'active' ? 'rgba(74,124,89,0.2)' : 'rgba(200,168,118,0.08)',
                color: p.statut === 'active' ? 'var(--leaf3)' : 'rgba(200,168,118,0.4)',
                border: `1px solid ${p.statut === 'active' ? 'rgba(74,124,89,0.4)' : 'var(--border)'}`,
              }}>
                ● {p.statut}
              </div>

              <span style={{ fontSize: '12px', color: 'var(--sand)', cursor: 'pointer', opacity: .6 }}>Voir →</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}