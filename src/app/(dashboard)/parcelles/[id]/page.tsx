'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { useParcelle } from '@/hooks/use-parcelles';
import { useCapteursByParcelle } from '@/hooks/use-capteurs';
import { useAnalyticsHourly } from '@/hooks/use-analytics';
import { useCapteursRealtime } from '@/hooks/use-capteurs-realtime';
import { useHasMounted } from '@/hooks/use-has-mounted';
import {
  AreaChart, Area, XAxis, YAxis,
  Tooltip, ResponsiveContainer,
} from 'recharts';

const tooltipStyle = {
  contentStyle: {
    background: 'var(--clay)',
    border: '1px solid rgba(200,168,118,0.2)',
    fontSize: '11px',
    fontFamily: 'DM Mono, monospace',
    color: 'var(--cream)',
  },
};

export default function ParcelleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id }  = use(params);
  const router  = useRouter();
  const mounted = useHasMounted();

  const { data: parcelle,  isLoading: loadingParcelle  } = useParcelle(id);
  const { data: capteurs,  isLoading: loadingCapteurs  } = useCapteursByParcelle(id);
  
  // Utilisation de _id pour le capteur principal du graphique
  const { data: analytics, isLoading: loadingAnalytics } = useAnalyticsHourly(
    capteurs?.[0]?._id ?? ''
  );
  const { donnees, isConnected } = useCapteursRealtime(id);

  if (loadingParcelle) return <Loader message="Chargement de la parcelle..." />;
  if (!parcelle)       return <Erreur message="Parcelle introuvable." />;

  return (
    <>
      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <button
            onClick={() => router.back()}
            style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', letterSpacing: '1px', background: 'transparent', border: '1px solid var(--border)', color: 'rgba(200,168,118,0.5)', padding: '4px 10px', cursor: 'pointer', marginBottom: '12px', textTransform: 'uppercase' }}
          >
            ← Retour
          </button>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            {parcelle.name}
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            {parcelle.culture_type} · {parcelle.surface_ha ?? 0} ha · {capteurs?.length ?? 0} capteurs
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: isConnected ? 'var(--leaf2)' : 'rgba(200,168,118,0.4)', background: isConnected ? 'rgba(74,124,89,0.15)' : 'rgba(200,168,118,0.05)', border: `1px solid ${isConnected ? 'rgba(74,124,89,0.3)' : 'var(--border)'}`, padding: '4px 12px' }}>
            <span style={{ width: '6px', height: '6px', background: isConnected ? 'var(--leaf2)' : 'rgba(200,168,118,0.3)', borderRadius: '50%', display: 'inline-block' }} />
            {isConnected ? 'Temps réel actif' : 'Temps réel inactif'}
          </div>
          <div style={{ 
            fontSize: '9px', 
            letterSpacing: '2px', 
            textTransform: 'uppercase', 
            padding: '6px 12px', 
            background: parcelle.status === 'ACTIVE' ? 'rgba(74,124,89,0.2)' : 'rgba(200,168,118,0.08)', 
            color: parcelle.status === 'ACTIVE' ? 'var(--leaf3)' : 'rgba(200,168,118,0.4)', 
            border: `1px solid ${parcelle.status === 'ACTIVE' ? 'rgba(74,124,89,0.4)' : 'var(--border)'}` 
          }}>
            ● {parcelle.status}
          </div>
        </div>
      </div>

      {/* Capteurs temps réel */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>📡 Capteurs en temps réel</div>
          <a href="/capteurs/claim" style={{ fontSize: '10px', color: 'var(--leaf2)', textDecoration: 'none', letterSpacing: '1px', textTransform: 'uppercase' }}>+ Ajouter un capteur</a>
        </div>
        <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
          {loadingCapteurs ? (
            <div style={{ color: 'rgba(200,168,118,0.4)', fontSize: '11px' }}>Chargement...</div>
          ) : capteurs?.length === 0 ? (
            <div style={{ color: 'rgba(200,168,118,0.4)', fontSize: '11px' }}>Aucun capteur sur cette parcelle.</div>
          ) : capteurs?.map((c) => {
            const rt = donnees[c.device_id];
            const battery = rt?.battery_level ?? 0;

            return (
              <div key={c._id} style={{ background: 'var(--clay)', border: '1px solid var(--border)', padding: '16px' }}>
                 <div style={{ fontSize: '12px', color: 'var(--cream)', marginBottom: '4px' }}>{c.device_id}</div>
                <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)', marginBottom: '12px', letterSpacing: '1px' }}>Zone {c.zone_id ?? 'N/A'}</div>
                {rt ? (
                  <>
                    <div style={{ fontFamily: 'Fraunces, serif', fontSize: '28px', fontWeight: 900, color: 'var(--wheat)', lineHeight: 1, marginBottom: '8px' }}>
                      {rt.temperature}°<span style={{ fontSize: '12px' }}>C</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ fontSize: '10px', color: 'var(--sky)' }}>💧 Hum. air : {rt.humidity_air}%</div>
                      <div style={{ fontSize: '10px', color: 'var(--leaf3)' }}>🌱 Hum. sol : {rt.humidity_soil}%</div>
                      <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)' }}>🔋 Batterie : {rt.battery_level}%</div>
                    </div>
                  </>
                ) : (
                  <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.3)' }}>En attente de données...</div>
                )}
                <div style={{ marginTop: '12px', height: '3px', background: 'rgba(200,168,118,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${battery}%`, background: battery > 50 ? 'var(--leaf2)' : battery > 20 ? 'var(--sun)' : 'var(--alert)', borderRadius: '2px' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Graphique analytiques */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>📈 Évolution sur 24h</div>
          <span style={{ fontSize: '10px', color: 'var(--sand)', opacity: .6 }}>Capteur principal</span>
        </div>
        <div style={{ padding: '20px' }}>
          {loadingAnalytics ? (
            <div style={{ height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px' }}>Chargement du graphique...</div>
          ) : (
            <div style={{ width: '100%', height: 220 }}>
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <AreaChart data={analytics ?? []} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                    <defs>
                      <linearGradient id="gT" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#e8c97a" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#e8c97a" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gH" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#5b9fd4" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#5b9fd4" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="recorded_at" tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} tickFormatter={v => new Date(v).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} />
                    <YAxis tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} />
                    <Tooltip {...tooltipStyle} labelFormatter={v => new Date(v).toLocaleString('fr-FR')} />
                    <Area type="monotone" dataKey="temperature"  name="Température (°C)" stroke="#e8c97a" strokeWidth={2} fill="url(#gT)" />
                    <Area type="monotone" dataKey="humidity_air" name="Humidité air (%)"  stroke="#5b9fd4" strokeWidth={2} fill="url(#gH)" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px' }}>
                  Chargement du graphique...
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Loader({ message }: { message: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'rgba(200,168,118,0.4)', fontSize: '11px', letterSpacing: '2px' }}>
      {message}
    </div>
  );
}

function Erreur({ message }: { message: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--alert)', fontSize: '11px', letterSpacing: '2px' }}>
      ⚠️ {message}
    </div>
  );
}