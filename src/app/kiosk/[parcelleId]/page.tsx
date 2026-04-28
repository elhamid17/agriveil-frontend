// src/app/kiosk/[parcelleId]/page.tsx
'use client';

import { use, useEffect, useState } from 'react';
import { useParcelle } from '@/hooks/use-parcelles';
import { useCapteursByParcelle } from '@/hooks/use-capteurs';
import { useCapteursRealtime } from '@/hooks/use-capteurs-realtime';
import { useActiveAlertes } from '@/hooks/use-alertes';

export default function KioskPage({
  params,
}: {
  params: Promise<{ parcelleId: string }>;
}) {
  const { parcelleId } = use(params);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const { data: parcelle } = useParcelle(parcelleId);
  const { data: capteurs } = useCapteursByParcelle(parcelleId);
  const { data: alertes }  = useActiveAlertes();
  const { donnees, isConnected } = useCapteursRealtime(parcelleId);

  const allReadings    = Object.values(donnees);
  const tempMoy        = allReadings.length ? (allReadings.reduce((s, d) => s + d.temperature,   0) / allReadings.length).toFixed(1) : '--';
  const humAirMoy      = allReadings.length ? (allReadings.reduce((s, d) => s + d.humidity_air,  0) / allReadings.length).toFixed(0) : '--';
  const humSolMoy      = allReadings.length ? (allReadings.reduce((s, d) => s + d.humidity_soil, 0) / allReadings.length).toFixed(0) : '--';
  const alertesActives = alertes?.length ?? 0;
  const capteursOnline = capteurs?.filter(c => c.statut === 'online').length ?? 0;

  const borderConnected    = isConnected ? '1px solid rgba(74,124,89,0.3)'   : '1px solid rgba(200,168,118,0.18)';
  const bgConnected        = isConnected ? 'rgba(74,124,89,0.15)'            : 'rgba(200,168,118,0.05)';
  const colorConnected     = isConnected ? 'var(--leaf2)'                    : 'rgba(200,168,118,0.4)';
  const dotConnected       = isConnected ? 'var(--leaf2)'                    : 'rgba(200,168,118,0.3)';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--soil)', display: 'flex', flexDirection: 'column', padding: '32px', gap: '24px', fontFamily: 'DM Mono, monospace' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '40px', height: '40px', border: '2px solid var(--leaf2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>🌿</div>
          <div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', fontWeight: 900, color: 'var(--wheat)', lineHeight: 1 }}>Agriveil</div>
            <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase', marginTop: '2px' }}>Mode Kiosque</div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '36px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1 }}>
            {time.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
          <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px', marginTop: '4px' }}>
            {time.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
        </div>
      </div>

      {/* Nom parcelle */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '48px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '8px' }}>
            {parcelle?.name ?? 'Parcelle'}
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase' }}>
            {parcelle?.culture} · {parcelle?.surface} ha · {capteursOnline} capteurs actifs
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: colorConnected, background: bgConnected, border: borderConnected, padding: '6px 14px' }}>
          <span style={{ width: '8px', height: '8px', background: dotConnected, borderRadius: '50%', display: 'inline-block' }} />
          {isConnected ? 'TEMPS RÉEL' : 'HORS LIGNE'}
        </div>
      </div>

      {/* Données principales */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {[
          { icon: '🌡️', val: tempMoy,   unit: '°C', label: 'Température moy.',  color: 'var(--wheat)', grad: 'linear-gradient(90deg, var(--sun), var(--wheat))' },
          { icon: '💧', val: humAirMoy, unit: '%',  label: 'Humidité air moy.', color: 'var(--sky)',   grad: 'linear-gradient(90deg, var(--water), var(--sky))' },
          { icon: '🌱', val: humSolMoy, unit: '%',  label: 'Humidité sol moy.', color: 'var(--leaf3)', grad: 'linear-gradient(90deg, var(--leaf), var(--leaf3))' },
        ].map(k => (
          <div key={k.label} style={{ background: 'var(--earth)', border: '1px solid var(--border)', padding: '32px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: k.grad }} />
            <div style={{ fontSize: '32px', marginBottom: '16px' }}>{k.icon}</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '80px', fontWeight: 900, color: k.color, lineHeight: 1 }}>{k.val}</div>
            <div style={{ fontSize: '24px', color: 'rgba(200,168,118,0.5)', marginTop: '4px' }}>{k.unit}</div>
            <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.4)', letterSpacing: '3px', textTransform: 'uppercase', marginTop: '16px' }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Capteurs individuels */}
      {capteurs && capteurs.length > 0 && (
        <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '18px', fontWeight: 700, color: 'var(--cream)' }}>📡 Capteurs individuels</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1px', background: 'var(--border)' }}>
            {capteurs.map((c) => {
              const rt         = donnees[c.id];
              const batColor   = c.battery_level > 50 ? 'var(--leaf2)' : c.battery_level > 20 ? 'var(--sun)' : 'var(--alert)';
              const dotColor   = c.statut === 'online' ? 'var(--leaf2)' : 'var(--alert)';
              return (
                <div key={c.id} style={{ background: 'var(--earth)', padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <div style={{ fontSize: '13px', color: 'var(--cream)' }}>{c.name}</div>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: dotColor }} />
                  </div>
                  <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)', marginBottom: '12px' }}>Zone {c.zone_id}</div>
                  {rt ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)' }}>🌡️ Temp.</span>
                        <span style={{ fontFamily: 'Fraunces, serif', fontSize: '16px', fontWeight: 700, color: 'var(--wheat)' }}>{rt.temperature}°C</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)' }}>💧 Hum. air</span>
                        <span style={{ fontFamily: 'Fraunces, serif', fontSize: '16px', fontWeight: 700, color: 'var(--sky)' }}>{rt.humidity_air}%</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)' }}>🌱 Sol</span>
                        <span style={{ fontFamily: 'Fraunces, serif', fontSize: '16px', fontWeight: 700, color: 'var(--leaf3)' }}>{rt.humidity_soil}%</span>
                      </div>
                    </div>
                  ) : (
                    <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.3)' }}>En attente de données...</div>
                  )}
                  <div style={{ marginTop: '12px', height: '3px', background: 'rgba(200,168,118,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: c.battery_level + '%', background: batColor, borderRadius: '2px' }} />
                  </div>
                  <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.35)', marginTop: '4px' }}>🔋 {c.battery_level}%</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Alertes actives */}
      {alertesActives > 0 && (
        <div style={{ background: 'rgba(192,57,43,0.08)', border: '1px solid rgba(192,57,43,0.3)', padding: '16px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ fontSize: '20px' }}>🚨</span>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '18px', fontWeight: 700, color: 'var(--alert)' }}>
              {alertesActives} alerte{alertesActives > 1 ? 's' : ''} active{alertesActives > 1 ? 's' : ''}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {alertes?.slice(0, 3).map(a => (
              <div key={a.id} style={{ fontSize: '12px', color: 'rgba(200,168,118,0.7)' }}>
                · {a.title}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
        <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.3)', letterSpacing: '1px' }}>
          Agriveil · Plateforme de surveillance agricole
        </div>
        <div
          onClick={() => window.location.href = '/'}
          style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', color: 'rgba(200,168,118,0.4)', textDecoration: 'none', border: '1px solid var(--border)', padding: '4px 10px', cursor: 'pointer' }}
        >
          Dashboard
        </div>
      </div>

    </div>
  );
}