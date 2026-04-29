'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import { useCapteurs } from '@/hooks/use-capteurs';
import { useCapteursRealtime } from '@/hooks/use-capteurs-realtime';
import { useAnalyticsHistory } from '@/hooks/use-analytics';
import { useIsMobile } from '@/hooks/use-is-mobile';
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

export default function CapteurDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const isMobile = useIsMobile();
  const mounted = useHasMounted();
  const { id }  = use(params);
  const router  = useRouter();

  const { data: capteurs } = useCapteurs();
  const capteur = capteurs?.find(c => c._id === id);

  const { data: history, isLoading: loadingHistory } = useAnalyticsHistory(id, 24);
  const { donnees, isConnected } = useCapteursRealtime(capteur?.parcelle_id ?? '');
  const realtime = capteur ? donnees[capteur.device_id] : undefined;

  if (!capteur) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '400px', gap: '16px' }}>
      <div style={{ fontSize: '48px' }}>📡</div>
      <div style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', color: 'var(--cream)' }}>Capteur introuvable</div>
      <button onClick={() => router.back()} style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--border)', background: 'transparent', color: 'var(--sand)', textTransform: 'uppercase' }}>
        ← Retour
      </button>
    </div>
  );

  const battery = capteur.last_reading?.battery_level ?? 0;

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
            {capteur.device_id}
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
           Zone {capteur.zone_id ?? 'N/A'} · Dernière synchro : {capteur.last_seen ? new Date(capteur.last_seen).toLocaleString('fr-FR') : 'Jamais'}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: isConnected ? 'var(--leaf2)' : 'rgba(200,168,118,0.4)', background: isConnected ? 'rgba(74,124,89,0.15)' : 'rgba(200,168,118,0.05)', border: `1px solid ${isConnected ? 'rgba(74,124,89,0.3)' : 'var(--border)'}`, padding: '4px 12px' }}>
            <span style={{ width: '6px', height: '6px', background: isConnected ? 'var(--leaf2)' : 'rgba(200,168,118,0.3)', borderRadius: '50%', display: 'inline-block' }} />
            {isConnected ? 'Temps réel actif' : 'Temps réel inactif'}
          </div>
          <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', padding: '6px 12px', background: capteur.status === 'ACTIVE' ? 'rgba(74,124,89,0.2)' : 'rgba(192,57,43,0.15)', color: capteur.status === 'ACTIVE' ? 'var(--leaf3)' : 'var(--alert)', border: `1px solid ${capteur.status === 'ACTIVE' ? 'rgba(74,124,89,0.4)' : 'rgba(192,57,43,0.3)'}` }}>
            ● {capteur.status === 'ACTIVE' ? 'CONNECTÉ' : 'HORS LIGNE'}
          </div>
        </div>
      </div>

      {/* Données temps réel */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { icon: '🌡️', label: 'Température',   val: realtime ? `${realtime.temperature}°C`    : '--',  color: 'var(--wheat)' },
          { icon: '💧', label: 'Humidité air',   val: realtime ? `${realtime.humidity_air}%`    : '--',  color: 'var(--sky)' },
          { icon: '🌱', label: 'Humidité sol',   val: realtime ? `${realtime.humidity_soil}%`   : '--',  color: 'var(--leaf3)' },
          { icon: '🔋', label: 'Batterie',       val: `${battery}%`,                              color: battery > 50 ? 'var(--leaf3)' : battery > 20 ? 'var(--sun)' : 'var(--alert)' },
        ].map(k => (
          <div key={k.label} style={{ background: 'var(--earth)', border: '1px solid var(--border)', padding: '20px', position: 'relative', overflow: 'hidden' }}>
            <span style={{ fontSize: '24px', marginBottom: '10px', display: 'block' }}>{k.icon}</span>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, lineHeight: 1, marginBottom: '4px', color: k.color }}>
              {realtime || k.label === 'Batterie' ? k.val : <span style={{ fontSize: '16px', color: 'rgba(200,168,118,0.3)' }}>En attente...</span>}
            </div>
            <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase' }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Graphique 24h */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>📈 Évolution sur 24h</div>
          <span style={{ fontSize: '10px', color: 'var(--sand)', opacity: .6 }}>{capteur.device_id}</span>
        </div>
        <div style={{ padding: '20px' }}>
          {loadingHistory ? (
            <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px', letterSpacing: '2px' }}>Chargement...</div>
          ) : !history?.length ? (
            <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px' }}>Aucune donnée disponible.</div>
          ) : (
            <div style={{ width: '100%', height: 260 }}>
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <AreaChart data={history} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                    <defs>
                      <linearGradient id="gT" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#e8c97a" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#e8c97a" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gH" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#5b9fd4" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#5b9fd4" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gS" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#9dd4a8" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#9dd4a8" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="recorded_at" tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} tickFormatter={v => new Date(v).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} />
                    <YAxis tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} />
                    <Tooltip {...tooltipStyle} labelFormatter={v => new Date(v).toLocaleString('fr-FR')} />
                    <Area type="monotone" dataKey="temperature"   name="Température (°C)" stroke="#e8c97a" strokeWidth={2} fill="url(#gT)" />
                    <Area type="monotone" dataKey="humidity_air"  name="Humidité air (%)" stroke="#5b9fd4" strokeWidth={2} fill="url(#gH)" />
                    <Area type="monotone" dataKey="humidity_soil" name="Humidité sol (%)" stroke="#9dd4a8" strokeWidth={2} fill="url(#gS)" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px' }}>
                  Chargement du graphique...
                </div>
              )}
            </div>
          )}
          <div style={{ display: 'flex', gap: '20px', marginTop: '12px' }}>
            {[
              { color: '#e8c97a', label: 'Température (°C)' },
              { color: '#5b9fd4', label: 'Humidité air (%)' },
              { color: '#9dd4a8', label: 'Humidité sol (%)' },
            ].map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: 'rgba(200,168,118,0.6)' }}>
                <div style={{ width: '20px', height: '2px', background: l.color }} />
                {l.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Infos capteur */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>ℹ️ Informations</div>
        </div>
        <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '12px' }}>
          {[
            { label: 'ID Technique',  val: capteur._id },
            { label: 'Device ID',     val: capteur.device_id },
            { label: 'Parcelle ID',   val: capteur.parcelle_id ?? 'N/A' },
            { label: 'Zone',          val: capteur.zone_id ?? 'N/A' },
            { label: 'Statut',        val: capteur.status },
            { label: 'Batterie',      val: `${battery}%` },
            { label: 'Dernière synchro', val: capteur.last_seen ? new Date(capteur.last_seen).toLocaleString('fr-FR') : 'Jamais' },
          ].map(info => (
            <div key={info.label} style={{ background: 'var(--clay)', border: '1px solid var(--border)', padding: '12px 14px' }}>
              <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '4px' }}>{info.label}</div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: 'var(--cream)', wordBreak: 'break-all' }}>{info.val}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}