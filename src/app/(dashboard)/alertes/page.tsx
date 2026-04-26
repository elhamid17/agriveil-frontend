// src/app/(dashboard)/alertes/page.tsx
'use client';

import { useState } from 'react';

const MOCK_ALERTES = [
  { id: '1', type: 'crit', icon: '🚨', titre: 'Humidité sol critique',     message: 'La parcelle Nord a une humidité sol inférieure à 20%.', parcelle: 'Parcelle A · Zone 1', date: '26 avr · 06:32', lue: false },
  { id: '2', type: 'warn', icon: '⚠️', titre: 'Température élevée',        message: 'Température supérieure à 38°C détectée sur la Parcelle Est.', parcelle: 'Parcelle Est', date: '26 avr · 05:15', lue: false },
  { id: '3', type: 'crit', icon: '🚨', titre: 'Capteur C3 déconnecté',     message: 'Le capteur C3 ne répond plus depuis 2 heures.', parcelle: 'Parcelle Est', date: '25 avr · 22:10', lue: true },
  { id: '4', type: 'ok',   icon: '✅', titre: 'Arrosage Zone A complété',  message: 'L\'arrosage matinal s\'est terminé avec succès. 840L utilisés.', parcelle: 'Parcelle A · Zone 1', date: '25 avr · 06:45', lue: true },
  { id: '5', type: 'info', icon: 'ℹ️', titre: 'Mise à jour firmware',      message: 'Une mise à jour est disponible pour 3 capteurs ESP32.', parcelle: 'Système', date: '24 avr · 18:00', lue: true },
];

const TYPE_STYLES: Record<string, { border: string; bg: string; badge: string; badgeText: string }> = {
  crit: { border: 'var(--alert)',  bg: 'rgba(192,57,43,0.08)',   badge: 'rgba(192,57,43,0.2)',  badgeText: 'var(--alert)' },
  warn: { border: 'var(--sun)',    bg: 'rgba(240,165,0,0.06)',   badge: 'rgba(240,165,0,0.2)',  badgeText: 'var(--sun)' },
  ok:   { border: 'var(--leaf2)', bg: 'rgba(74,124,89,0.06)',   badge: 'rgba(74,124,89,0.2)',  badgeText: 'var(--leaf3)' },
  info: { border: 'var(--water2)',bg: 'rgba(58,122,191,0.06)',  badge: 'rgba(58,122,191,0.2)', badgeText: 'var(--sky)' },
};

const TYPE_LABELS: Record<string, string> = {
  crit: 'CRITIQUE', warn: 'ATTENTION', ok: 'OK', info: 'INFO',
};

export default function AlertesPage() {
  const [alertes, setAlertes] = useState(MOCK_ALERTES);

  function marquerLue(id: string) {
    setAlertes(prev => prev.map(a => a.id === id ? { ...a, lue: true } : a));
  }

  function toutMarquerLu() {
    setAlertes(prev => prev.map(a => ({ ...a, lue: true })));
  }

  const nonLues = alertes.filter(a => !a.lue).length;

  return (
    <>
      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            Alertes
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            {nonLues} non lue{nonLues > 1 ? 's' : ''} · {alertes.length} au total
          </div>
        </div>
        {nonLues > 0 && (
          <button
            onClick={toutMarquerLu}
            style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--border2)', background: 'transparent', color: 'var(--sand)', textTransform: 'uppercase' }}
          >
            ✓ Tout marquer comme lu
          </button>
        )}
      </div>

      {/* Liste alertes */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>🔔 Toutes les alertes</div>
        </div>
        <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {alertes.map((a) => {
            const s = TYPE_STYLES[a.type];
            return (
              <div key={a.id} style={{
                display: 'flex', alignItems: 'flex-start', gap: '14px',
                padding: '14px 16px',
                background: a.lue ? 'var(--clay)' : s.bg,
                border: '1px solid var(--border)',
                borderLeft: `3px solid ${a.lue ? 'rgba(200,168,118,0.2)' : s.border}`,
                opacity: a.lue ? 0.6 : 1,
                transition: 'opacity .2s',
              }}>
                {/* Icône */}
                <span style={{ fontSize: '18px', flexShrink: 0, marginTop: '2px' }}>{a.icon}</span>

                {/* Contenu */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--cream)', fontWeight: 500 }}>{a.titre}</span>
                    {!a.lue && <span style={{ width: '6px', height: '6px', background: 'var(--alert)', borderRadius: '50%', display: 'inline-block', flexShrink: 0 }} />}
                  </div>
                  <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.6)', marginBottom: '4px' }}>{a.message}</div>
                  <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)', letterSpacing: '1px' }}>{a.parcelle} · {a.date}</div>
                </div>

                {/* Badge type */}
                <div style={{ fontSize: '9px', padding: '3px 8px', letterSpacing: '1px', textTransform: 'uppercase', background: s.badge, color: s.badgeText, flexShrink: 0 }}>
                  {TYPE_LABELS[a.type]}
                </div>

                {/* Bouton lu */}
                {!a.lue && (
                  <button
                    onClick={() => marquerLue(a.id)}
                    style={{ fontSize: '9px', letterSpacing: '1px', textTransform: 'uppercase', background: 'transparent', border: '1px solid var(--border)', color: 'rgba(200,168,118,0.5)', padding: '3px 8px', cursor: 'pointer', flexShrink: 0 }}
                  >
                    ✓ Lu
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}