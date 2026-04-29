'use client';

import { useIsMobile } from '@/hooks/use-is-mobile';
import { useAuthStore } from '@/store/auth-store';
import { useAnalyticsStats } from '@/hooks/use-analytics';
import { useCapteurs } from '@/hooks/use-capteurs';
import { useActiveAlertes } from '@/hooks/use-alertes';
import { useHasMounted } from '@/hooks/use-has-mounted';
import {
  AreaChart, Area, XAxis, YAxis,
  Tooltip, ResponsiveContainer,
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

const ZONES = [
  { name: 'Zone A', statut: 'EN COURS',    statusCls: 'on',  hum: 62, active: true  },
  { name: 'Zone B', statut: 'INACTIF',     statusCls: 'off', hum: 34, active: false },
  { name: 'Zone C', statut: 'PLANIFIÉ 14H',statusCls: 'sch', hum: 71, active: false },
  { name: 'Zone D', statut: 'INACTIF',     statusCls: 'off', hum: 55, active: false },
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

export default function DashboardPage() {
  const { user } = useAuthStore();
  const prenom = user?.email?.split('@')[0] ?? 'Agriculteur';
  const isMobile = useIsMobile();
  const mounted = useHasMounted();

  const { data: stats,    isLoading: loadingStats    } = useAnalyticsStats();
  const { data: capteurs, isLoading: loadingCapteurs } = useCapteurs();
  const { data: alertes,  isLoading: loadingAlertes  } = useActiveAlertes();

  const now     = new Date();
  const dateStr = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  const connectes  = capteurs?.filter(c => c.status === 'ACTIVE').length ?? 0;
  const nbAlertes  = alertes?.length ?? 0;

  return (
    <>
      {/* PAGE HEADER */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            Bonjour, <em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--sand)' }}>{prenom}</em> 👋
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            {dateStr} · {loadingCapteurs ? '...' : `${connectes} capteurs connectés`}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--border2)', background: 'transparent', color: 'var(--sand)', textTransform: 'uppercase' }}>
            📄 Rapport
          </button>
          <button style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--leaf)', background: 'var(--leaf)', color: 'var(--cream)', textTransform: 'uppercase' }}>
            💧 Arrosage Manuel
          </button>
        </div>
      </div>

      {/* KPI ROW */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)', gap: '16px', marginBottom: '24px' }}>
        <KpiCard
          color="green" icon="📡"
          val={loadingStats ? '...' : `${stats?.total_devices ?? 0}`}
          label="Capteurs (total)"
          delta="Tenant" deltaUp
        />
        <KpiCard
          color="blue" icon="📥"
          val={loadingStats ? '...' : `${stats?.total_readings ?? 0}`}
          label="Relevés (total)"
          delta="Tenant" deltaUp
        />
        <KpiCard
          color="amber" icon="🕒"
          val={loadingStats ? '...' : (stats?.first_reading ? new Date(stats.first_reading).toLocaleDateString('fr-FR') : '--')}
          label="Première donnée"
          delta={stats?.first_reading ? new Date(stats.first_reading).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '--'}
          deltaUp
        />
        <KpiCard
          color="red" icon="🔔"
          val={loadingAlertes ? '...' : `${nbAlertes}`}
          label="Alertes actives"
          delta={stats?.last_reading ? `Dernière donnée: ${new Date(stats.last_reading).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}` : (nbAlertes > 0 ? `${nbAlertes} en cours` : 'Aucune alerte')}
          deltaUp={nbAlertes === 0}
        />
      </div>

      {/* CONTENT GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 300px', gap: '20px', marginBottom: '24px' }}>

        <Panel title="🗺️ Carte des parcelles" action="PLEIN ÉCRAN →">
          <MapMini />
        </Panel>

        <Panel title="📈 Évolution 24h" action="PLAGE →">
          <div style={{ width: '100%', height: 200 }}>
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={CHART_DATA} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                  <defs>
                    <linearGradient id="gLeaf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#6aad7a" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6aad7a" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#5b9fd4" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#5b9fd4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="h" tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} />
                  <YAxis tick={{ fontSize: 9, fill: 'rgba(200,168,118,0.4)', fontFamily: 'DM Mono' }} />
                  <Tooltip {...tooltipStyle} />
                  <Area type="monotone" dataKey="temp" name="Température (°C)" stroke="#6aad7a" strokeWidth={2} fill="url(#gLeaf)" />
                  <Area type="monotone" dataKey="hum"  name="Humidité air (%)" stroke="#5b9fd4" strokeWidth={2} fill="url(#gWater)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px' }}>
                Chargement du graphique...
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
            <LegendItem color="#6aad7a" label="Température (°C)" />
            <LegendItem color="#5b9fd4" label="Humidité air (%)" />
          </div>
        </Panel>

        <Panel title="📡 Capteurs live" action="TOUS →">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {loadingCapteurs ? (
              <div style={{ color: 'rgba(200,168,118,0.4)', fontSize: '11px', padding: '20px 0' }}>Chargement...</div>
            ) : capteurs?.slice(0, 5).map((c) => {
              const battery = c.last_reading?.battery_level ?? 0;
              return (
                <div key={c._id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', background: 'rgba(200,168,118,0.08)', border: '1px solid var(--border)', flexShrink: 0 }}>
                    📡
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '12px', color: 'var(--cream)', marginBottom: '2px' }}>{c.device_id}</div>
                    <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)' }}>Zone {c.zone_id ?? 'N/A'}</div>
                    <div style={{ height: '3px', background: 'rgba(200,168,118,0.1)', borderRadius: '2px', marginTop: '4px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${battery}%`, background: battery > 50 ? 'var(--leaf2)' : battery > 20 ? 'var(--sun)' : 'var(--alert)', borderRadius: '2px' }} />
                    </div>
                  </div>
                  <div style={{ fontFamily: 'Fraunces, serif', fontSize: '16px', fontWeight: 700, color: c.status === 'ACTIVE' ? 'var(--leaf3)' : 'var(--alert)' }}>
                    {battery}<span style={{ fontSize: '10px', color: 'rgba(200,168,118,0.4)', marginLeft: '2px' }}>%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>

      {/* ZONES D'ARROSAGE */}
      <div style={{ marginBottom: '24px' }}>
        <Panel title="💧 Zones d'arrosage" action="CONFIGURER →">
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)', gap: '12px' }}>
            {ZONES.map((z) => (
              <div key={z.name} style={{ background: z.active ? 'rgba(58,122,191,0.12)' : 'var(--clay)', border: `1px solid ${z.active ? 'var(--water2)' : 'var(--border)'}`, padding: '16px', cursor: 'pointer', position: 'relative', transition: 'all .2s' }}>
                {z.active && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, var(--water), var(--sky))' }} />}
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '14px', fontWeight: 700, color: 'var(--cream)', marginBottom: '4px' }}>{z.name}</div>
                <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px', color: z.statusCls === 'on' ? 'var(--water2)' : z.statusCls === 'sch' ? 'var(--wheat)' : 'rgba(200,168,118,0.4)' }}>● {z.statut}</div>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', fontWeight: 900, color: 'var(--leaf3)', lineHeight: 1 }}>{z.hum}<span style={{ fontSize: '12px' }}>%</span></div>
                <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)', letterSpacing: '1px', marginBottom: '10px' }}>HUMIDITÉ SOL</div>
                <div style={{ height: '3px', background: 'rgba(200,168,118,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${z.hum}%`, background: 'linear-gradient(90deg, var(--leaf), var(--water2))', borderRadius: '2px' }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* BOTTOM GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr', gap: '20px' }}>
        <Panel title="🔔 Alertes actives" action="TOUTES →">
          {loadingAlertes ? (
            <div style={{ color: 'rgba(200,168,118,0.4)', fontSize: '11px' }}>Chargement...</div>
          ) : alertes?.length === 0 ? (
            <div style={{ color: 'var(--leaf3)', fontSize: '11px', padding: '12px 0' }}>✅ Aucune alerte active</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {alertes?.slice(0, 3).map((a) => {
                // Logique de mapping pour éviter l'erreur de type
                const isCritical = ['TEMPERATURE_HIGH', 'BATTERY_LOW', 'DEVICE_INACTIVE'].includes(a.type);
                const isWarning  = ['TEMPERATURE_LOW', 'HUMIDITY_SOIL_LOW', 'HUMIDITY_AIR_LOW'].includes(a.type);
                
                const borderColor = isCritical ? 'var(--alert)' : isWarning ? 'var(--sun)' : 'var(--leaf2)';
                const icon = isCritical ? '🚨' : isWarning ? '⚠️' : '✅';

                return (
                  <div key={a._id} style={{ 
                    display: 'flex', 
                    alignItems: 'flex-start', 
                    gap: '10px', 
                    padding: '10px 12px', 
                    background: 'var(--clay)', 
                    border: '1px solid var(--border)', 
                    borderLeft: `3px solid ${borderColor}`, 
                    fontSize: '11px' 
                  }}>
                    <span style={{ fontSize: '14px', flexShrink: 0 }}>{icon}</span>
                    <div style={{ flex: 1 }}>
                       <div style={{ color: 'var(--cream)', marginBottom: '2px' }}>{a.message ?? a.type}</div>
                      <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.45)', letterSpacing: '1px' }}>
                        {new Date(a.createdAt).toLocaleString('fr-FR')}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Panel>

        <Panel title="🖥️ Mode Kiosque" action="OUVRIR →">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center', padding: '12px 0' }}>
            <div style={{ fontSize: '9px', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(200,168,118,0.4)' }}>Parcelle A — Zone 1</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '72px', fontWeight: 900, lineHeight: 1, color: 'var(--wheat)', filter: 'drop-shadow(0 0 20px rgba(232,201,122,0.3))' }}>
              {loadingStats ? '--' : `${stats?.total_devices ?? 0}`}
            </div>
            <div style={{ display: 'flex', gap: '24px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '22px', fontWeight: 700, color: 'var(--sky)' }}>
                  {loadingStats ? '--' : `${stats?.total_readings ?? 0}`}
                </div>
                <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)', letterSpacing: '1px' }}>RELEVÉS</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '22px', fontWeight: 700, color: 'var(--leaf3)' }}>
                  {loadingStats ? '--' : (stats?.last_reading ? new Date(stats.last_reading).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '--')}
                </div>
                <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)', letterSpacing: '1px' }}>DERNIÈRE</div>
              </div>
            </div>
          </div>
        </Panel>
      </div>
    </>
  );
}

// Composants utilitaires locaux
type KpiColor = 'green' | 'blue' | 'amber' | 'red';

type KpiCardProps = {
  color: KpiColor;
  icon: string;
  val: string;
  label: string;
  delta: string;
  deltaUp: boolean;
};

function KpiCard({ color, icon, val, label, delta, deltaUp }: KpiCardProps) {
  const colors: Record<KpiColor, { top: string; val: string }> = {
    green: { top: 'linear-gradient(90deg, var(--leaf), var(--leaf3))',   val: 'var(--leaf3)' },
    blue:  { top: 'linear-gradient(90deg, var(--water), var(--sky))',    val: 'var(--sky)' },
    amber: { top: 'linear-gradient(90deg, var(--sun), var(--wheat))',    val: 'var(--wheat)' },
    red:   { top: 'linear-gradient(90deg, var(--alert), #e74c3c)',       val: '#e74c3c' },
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

function Panel({ title, action, children }: { title: string; action?: string; children: React.ReactNode }) {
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
    <div style={{ position: 'relative', height: '200px', background: '#151008', borderRadius: '2px', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(200,168,118,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(200,168,118,0.05) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <polygon points="80,40 200,25 215,110 95,128" fill="rgba(74,124,89,0.35)" stroke="rgba(106,173,122,0.6)" strokeWidth="1.5" />
        <polygon points="215,35 330,45 320,120 205,110" fill="rgba(232,201,122,0.2)" stroke="rgba(232,201,122,0.5)" strokeWidth="1.5" />
        <polygon points="85,138 295,124 285,195 75,205" fill="rgba(58,122,191,0.2)" stroke="rgba(91,159,212,0.5)" strokeWidth="1.5" />
        <text x="140" y="78"  fill="rgba(245,234,216,0.7)" fontSize="8" letterSpacing="1" textAnchor="middle" fontFamily="DM Mono">BLÉ NORD</text>
        <text x="265" y="82"  fill="rgba(245,234,216,0.7)" fontSize="8" letterSpacing="1" textAnchor="middle" fontFamily="DM Mono">MAÏS EST</text>
        <text x="185" y="168" fill="rgba(245,234,216,0.7)" fontSize="8" letterSpacing="1" textAnchor="middle" fontFamily="DM Mono">LÉGUMES SUD</text>
      </svg>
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