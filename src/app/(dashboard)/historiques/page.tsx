'use client';

import { useState } from 'react';
import { useCapteurs } from '@/hooks/use-capteurs';
import { useAnalyticsHistory, useAnalyticsHourly } from '@/hooks/use-analytics';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { useHasMounted } from '@/hooks/use-has-mounted';
import {
  AreaChart, Area, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';

const PERIODES = [
  { label: "Aujourd'hui", hours: 24  },
  { label: '7 derniers jours', hours: 168 },
  { label: '30 derniers jours', hours: 720 },
];

const tooltipStyle = {
  contentStyle: {
    background: 'var(--clay)',
    border: '1px solid rgba(200,168,118,0.2)',
    fontSize: '11px',
    fontFamily: 'DM Mono, monospace',
    color: 'var(--cream)',
  },
};

function formatTime(val: string) {
  return new Date(val).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

export default function HistoriquesPage() {
  const isMobile = useIsMobile();
  const mounted = useHasMounted();
  const [selectedDeviceId, setSelectedDeviceId] = useState('');
  const [selectedHours,    setSelectedHours]    = useState(24);

  const { data: capteurs, isLoading: loadingCapteurs } = useCapteurs();

  // Correction : Utilisation de _id au lieu de id
  const deviceId = selectedDeviceId || capteurs?.[0]?._id || '';

  const { data: history,  isLoading: loadingHistory  } = useAnalyticsHistory(deviceId, selectedHours);
  const { data: hourly,   isLoading: loadingHourly   } = useAnalyticsHourly(deviceId, selectedHours);

  // Stats calculées depuis les données
  // Stats calculées avec repli sur 0 si la donnée est manquante
const tempMoy = history?.length 
  ? (history.reduce((s, d) => s + (d.temperature ?? 0), 0) / history.length).toFixed(1) 
  : '--';

const humAirMoy = history?.length 
  ? (history.reduce((s, d) => s + (d.humidity_air ?? 0), 0) / history.length).toFixed(0) 
  : '--';

const humSolMoy = history?.length 
  ? (history.reduce((s, d) => s + (d.humidity_soil ?? 0), 0) / history.length).toFixed(0) 
  : '--';
  // Correction : Utilisation de _id
  const capteurSelectionne = capteurs?.find(c => c._id === deviceId);

  return (
    <>
      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            Historiques
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            Données climatiques et du sol
          </div>
        </div>

        {/* Filtres */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {/* Sélecteur capteur */}
          <select
            value={deviceId}
            onChange={e => setSelectedDeviceId(e.target.value)}
            style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', background: 'var(--clay)', border: '1px solid var(--border2)', color: 'var(--sand)', padding: '8px 12px', outline: 'none', cursor: 'pointer' }}
          >
            {loadingCapteurs ? (
              <option>Chargement...</option>
            ) : capteurs?.map(c => (
              // Correction : key et value avec _id, label avec device_id
              <option key={c._id} value={c._id}>{c.device_id}</option>
            ))}
          </select>

          {/* Sélecteur période */}
          <select
            value={selectedHours}
            onChange={e => setSelectedHours(Number(e.target.value))}
            style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', background: 'var(--clay)', border: '1px solid var(--border2)', color: 'var(--sand)', padding: '8px 12px', outline: 'none', cursor: 'pointer' }}
          >
            {PERIODES.map(p => (
              <option key={p.hours} value={p.hours}>{p.label}</option>
            ))}
          </select>

          <button style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--border2)', background: 'transparent', color: 'var(--sand)', textTransform: 'uppercase' }}>
            📄 Exporter
          </button>
        </div>
      </div>

      {/* KPI rapides */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)', gap: '12px', marginBottom: '24px' }}>
        {[
          { label: 'Temp. moy.',     val: loadingHistory ? '...' : `${tempMoy}°`,   color: 'var(--wheat)',  icon: '🌡️' },
          { label: 'Hum. air moy.',  val: loadingHistory ? '...' : `${humAirMoy}%`, color: 'var(--sky)',    icon: '💧' },
          { label: 'Hum. sol moy.',  val: loadingHistory ? '...' : `${humSolMoy}%`, color: 'var(--leaf3)', icon: '🌱' },
          // Correction : status === 'ACTIVE'
          { label: 'Capteur actif',  val: capteurSelectionne?.status === 'ACTIVE' ? '🟢' : '🔴', color: 'var(--water2)', icon: '📡' },
        ].map(k => (
          <div key={k.label} style={{ background: 'var(--earth)', border: '1px solid var(--border)', padding: '16px' }}>
            <span style={{ fontSize: '18px' }}>{k.icon}</span>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '28px', fontWeight: 900, color: k.color, lineHeight: 1, margin: '8px 0 4px' }}>{k.val}</div>
            <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase' }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Graphique Température & Humidité air */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>🌡️ Température & Humidité air</div>
          {/* Correction : device_id */}
          <span style={{ fontSize: '10px', color: 'var(--sand)', opacity: .6 }}>{capteurSelectionne?.device_id ?? '...'}</span>
        </div>
        <div style={{ padding: '20px' }}>
          {loadingHourly ? (
            <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px', letterSpacing: '2px' }}>
              Chargement du graphique...
            </div>
          ) : !hourly?.length ? (
            <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px' }}>
              Aucune donnée disponible pour cette période.
            </div>
          ) : (
            <div style={{ width: '100%', height: 260 }}>
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <AreaChart data={hourly} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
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
                    <XAxis dataKey="recorded_at" tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} tickFormatter={formatTime} />
                    <YAxis tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} />
                    <Tooltip {...tooltipStyle} labelFormatter={v => new Date(v).toLocaleString('fr-FR')} />
                    <Area type="monotone" dataKey="temperature"  name="Température (°C)" stroke="#e8c97a" strokeWidth={2} fill="url(#gTemp)" />
                    <Area type="monotone" dataKey="humidity_air" name="Humidité air (%)"  stroke="#5b9fd4" strokeWidth={2} fill="url(#gHum)" />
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
            <LegendItem color="#e8c97a" label="Température (°C)" />
            <LegendItem color="#5b9fd4" label="Humidité air (%)" />
          </div>
        </div>
      </div>

      {/* Graphique Humidité sol */}
      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>🌱 Humidité du sol</div>
          {/* Correction : device_id */}
          <span style={{ fontSize: '10px', color: 'var(--sand)', opacity: .6 }}>{capteurSelectionne?.device_id ?? '...'}</span>
        </div>
        <div style={{ padding: '20px' }}>
          {loadingHistory ? (
            <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px', letterSpacing: '2px' }}>
              Chargement du graphique...
            </div>
          ) : !history?.length ? (
            <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px' }}>
              Aucune donnée disponible pour cette période.
            </div>
          ) : (
            <div style={{ width: '100%', height: 200 }}>
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <LineChart data={history} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                    <XAxis dataKey="recorded_at" tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} tickFormatter={formatTime} />
                    <YAxis tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} domain={[0, 100]} />
                    <Tooltip {...tooltipStyle} labelFormatter={v => new Date(v).toLocaleString('fr-FR')} />
                    <Line type="monotone" dataKey="humidity_soil" name="Humidité sol (%)" stroke="#9dd4a8" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px' }}>
                  Chargement du graphique...
                </div>
              )}
            </div>
          )}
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