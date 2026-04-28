// src/app/(dashboard)/capteurs/page.tsx
'use client';

import { useIsMobile } from '@/hooks/use-is-mobile';
import { useCapteurs } from '@/hooks/use-capteurs';
import { useCapteursRealtime } from '@/hooks/use-capteurs-realtime';

const isMobile = useIsMobile();
export default function CapteursPage() {
  const { data: capteurs, isLoading, isError } = useCapteurs();
  const { donnees, isConnected } = useCapteursRealtime('all');

  if (isLoading) return <PageLoader message="Chargement des capteurs..." />;
  if (isError)   return <PageError message="Impossible de charger les capteurs." />;

  const connectes   = capteurs?.filter(c => c.statut === 'online').length ?? 0;
  const deconnectes = capteurs?.filter(c => c.statut === 'offline').length ?? 0;

  return (
    <>
      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            Capteurs
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            {connectes} connectés · {deconnectes} déconnectés · {capteurs?.length ?? 0} au total
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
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
          {capteurs?.map((c, i) => {
            const realtime = donnees[c.id];
            return (
              <div key={c.id} style={{ display: 'flex', alignItems: isMobile ? 'flex-start' : 'center', flexDirection: isMobile ? 'column' : 'row', gap: '12px', padding: '16px 0', borderBottom: i < (capteurs.length - 1) ? '1px solid var(--border)' : 'none', cursor: 'pointer' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0, background: 'rgba(200,168,118,0.08)', border: '1px solid var(--border)' }}>
                  📡
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', color: 'var(--cream)', marginBottom: '2px' }}>{c.name}</div>
                  <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)' }}>Zone {c.zone_id} · Dernière synchro : {new Date(c.last_seen).toLocaleTimeString('fr-FR')}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                    <div style={{ height: '3px', width: '80px', background: 'rgba(200,168,118,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${c.battery_level}%`, background: c.battery_level > 50 ? 'var(--leaf2)' : c.battery_level > 20 ? 'var(--sun)' : 'var(--alert)', borderRadius: '2px' }} />
                    </div>
                    <span style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)' }}>{c.battery_level}%</span>
                  </div>
                </div>

                {/* Valeur temps réel */}
                <div style={{ textAlign: 'right', minWidth: '100px' }}>
                  {realtime ? (
                    <div>
                      <div style={{ fontFamily: 'Fraunces, serif', fontSize: '18px', fontWeight: 700, color: 'var(--wheat)', lineHeight: 1 }}>
                        {realtime.temperature}°<span style={{ fontSize: '10px', color: 'rgba(200,168,118,0.4)' }}>C</span>
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--sky)', marginTop: '2px' }}>
                        💧 {realtime.humidity_air}% · 🌱 {realtime.humidity_soil}%
                      </div>
                    </div>
                  ) : (
                    <span style={{ fontSize: '10px', color: 'rgba(200,168,118,0.3)' }}>En attente...</span>
                  )}
                </div>

                <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', padding: '4px 10px', background: c.statut === 'online' ? 'rgba(74,124,89,0.2)' : 'rgba(192,57,43,0.15)', color: c.statut === 'online' ? 'var(--leaf3)' : 'var(--alert)', border: `1px solid ${c.statut === 'online' ? 'rgba(74,124,89,0.4)' : 'rgba(192,57,43,0.3)'}`, minWidth: '90px', textAlign: 'center' }}>
                  ● {c.statut === 'online' ? 'CONNECTÉ' : 'HORS LIGNE'}
                </div>

                <span style={{ fontSize: '12px', color: 'var(--sand)', opacity: .6 }}>Voir →</span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function PageLoader({ message }: { message: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'rgba(200,168,118,0.4)', fontSize: '11px', letterSpacing: '2px' }}>
      {message}
    </div>
  );
}

function PageError({ message }: { message: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--alert)', fontSize: '11px', letterSpacing: '2px' }}>
      ⚠️ {message}
    </div>
  );
}