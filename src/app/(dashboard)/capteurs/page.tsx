// src/app/(dashboard)/capteurs/page.tsx
'use client';

import { useState } from 'react';
import { useCapteursRealtime } from '@/hooks/use-capteurs-realtime';

const MOCK_CAPTEURS = [
  { id: 'capteur-a1', nom: 'Temp. Blé Nord',     parcelle: 'Parcelle A · Zone 1', type: 't', icon: '🌡️', statut: 'connecté',    batterie: 85, valeur: '22.4', unite: '°C', color: 'var(--wheat)' },
  { id: 'capteur-b2', nom: 'Hum. Légumes Sud',   parcelle: 'Parcelle C · Zone 2', type: 'h', icon: '💧', statut: 'connecté',    batterie: 72, valeur: '71',   unite: '%',  color: 'var(--sky)' },
  { id: 'capteur-b3', nom: 'Humidité sol Maïs',  parcelle: 'Parcelle D · Zone 3', type: 's', icon: '🌱', statut: 'connecté',    batterie: 52, valeur: '34',   unite: '%',  color: 'var(--leaf3)' },
  { id: 'capteur-c1', nom: 'Pluviomètre',        parcelle: 'Station centrale',    type: 'r', icon: '🌧️', statut: 'connecté',    batterie: 91, valeur: '0.8',  unite: 'mm', color: 'var(--sky)' },
  { id: 'capteur-c2', nom: 'Luminosité',         parcelle: 'Station centrale',    type: 'r', icon: '☀️', statut: 'connecté',    batterie: 91, valeur: '600',  unite: 'lx', color: 'var(--wheat)' },
  { id: 'capteur-c3', nom: 'Capteur C3',         parcelle: 'Parcelle Est',        type: 't', icon: '🌡️', statut: 'déconnecté',  batterie: 12, valeur: '--',   unite: '',   color: 'var(--alert)' },
];

export default function CapteursPage() {
  const [capteurs] = useState(MOCK_CAPTEURS);
  const { isConnected } = useCapteursRealtime('parcelle-1');

  const connectes   = capteurs.filter(c => c.statut === 'connecté').length;
  const deconnectes = capteurs.filter(c => c.statut === 'déconnecté').length;

  return (
    <>
      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            Capteurs
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            {connectes} connectés · {deconnectes} déconnectés · {capteurs.length} au total
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {/* Indicateur temps réel */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: isConnected ? 'var(--leaf2)' : 'rgba(200,168,118,0.4)', background: isConnected ? 'rgba(74,124,89,0.15)' : 'rgba(200,168,118,0.05)', border: `1px solid ${isConnected ? 'rgba(74,124,89,0.3)' : 'var(--border)'}`, padding: '4px 12px' }}>
            <span style={{ width: '6px', height: '6px', background: isConnected ? 'var(--leaf2)' : 'rgba(200,168,118,0.3)', borderRadius: '50%', display: 'inline-block' }} />
            {isConnected ? 'Temps réel actif' : 'Temps réel inactif'}
          </div>
          <button style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--leaf)', background: 'var(--leaf)', color: 'var(--cream)', textTransform: 'uppercase' }}>
            + Ajouter
          </button>
        </div>
      </div>

      {/* Liste capteurs */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>📡 Liste des capteurs</div>
          <span style={{ fontSize: '10px', color: 'var(--sand)', opacity: .6, letterSpacing: '1px', textTransform: 'uppercase' }}>TOUS →</span>
        </div>
        <div style={{ padding: '0 20px' }}>
          {capteurs.map((c, i) => (
            <div key={c.id} style={{
              display: 'flex', alignItems: 'center', gap: '16px',
              padding: '16px 0',
              borderBottom: i < capteurs.length - 1 ? '1px solid var(--border)' : 'none',
              cursor: 'pointer',
            }}>
              {/* Icône */}
              <div style={{
                width: '40px', height: '40px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '16px', flexShrink: 0,
                background: 'rgba(200,168,118,0.08)',
                border: '1px solid var(--border)',
              }}>
                {c.icon}
              </div>

              {/* Infos */}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', color: 'var(--cream)', marginBottom: '2px' }}>{c.nom}</div>
                <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)' }}>{c.parcelle}</div>
                {/* Barre batterie */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                  <div style={{ height: '3px', width: '80px', background: 'rgba(200,168,118,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${c.batterie}%`, background: c.batterie > 50 ? 'var(--leaf2)' : c.batterie > 20 ? 'var(--sun)' : 'var(--alert)', borderRadius: '2px', transition: 'width .8s' }} />
                  </div>
                  <span style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)' }}>{c.batterie}%</span>
                </div>
              </div>

              {/* Valeur temps réel */}
              <div style={{ textAlign: 'right', minWidth: '80px' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '22px', fontWeight: 700, color: c.color, lineHeight: 1 }}>
                  {c.valeur}<span style={{ fontSize: '11px', color: 'rgba(200,168,118,0.4)', marginLeft: '2px' }}>{c.unite}</span>
                </div>
              </div>

              {/* Statut */}
              <div style={{
                fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', padding: '4px 10px',
                background: c.statut === 'connecté' ? 'rgba(74,124,89,0.2)' : 'rgba(192,57,43,0.15)',
                color: c.statut === 'connecté' ? 'var(--leaf3)' : 'var(--alert)',
                border: `1px solid ${c.statut === 'connecté' ? 'rgba(74,124,89,0.4)' : 'rgba(192,57,43,0.3)'}`,
                minWidth: '100px', textAlign: 'center',
              }}>
                ● {c.statut}
              </div>

              <span style={{ fontSize: '12px', color: 'var(--sand)', opacity: .6 }}>Voir →</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}