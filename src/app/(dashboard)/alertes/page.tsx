'use client';

import { useAlertes } from '@/hooks/use-alertes';

const TYPE_STYLES: Record<string, { border: string; bg: string; badge: string; badgeText: string }> = {
  critical: { border: 'var(--alert)',  bg: 'rgba(192,57,43,0.08)',  badge: 'rgba(192,57,43,0.2)',  badgeText: 'var(--alert)' },
  warning:  { border: 'var(--sun)',    bg: 'rgba(240,165,0,0.06)',  badge: 'rgba(240,165,0,0.2)',  badgeText: 'var(--sun)' },
  ok:       { border: 'var(--leaf2)', bg: 'rgba(74,124,89,0.06)',  badge: 'rgba(74,124,89,0.2)',  badgeText: 'var(--leaf3)' },
  info:     { border: 'var(--water2)',bg: 'rgba(58,122,191,0.06)', badge: 'rgba(58,122,191,0.2)', badgeText: 'var(--sky)' },
};

const TYPE_ICONS: Record<string, string> = { critical: '🚨', warning: '⚠️', ok: '✅', info: 'ℹ️' };
const TYPE_LABELS: Record<string, string> = { critical: 'CRITIQUE', warning: 'ATTENTION', ok: 'OK', info: 'INFO' };

export default function AlertesPage() {
  const { data: alertes, isLoading, isError } = useAlertes();

  if (isLoading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'rgba(200,168,118,0.4)', fontSize: '11px', letterSpacing: '2px' }}>Chargement des alertes...</div>;
  if (isError)   return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--alert)', fontSize: '11px' }}>⚠️ Impossible de charger les alertes.</div>;

  const nonLues = alertes?.filter(a => a.status == 'ACTIVE').length ?? 0;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            Alertes
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            {nonLues} non lue{nonLues > 1 ? 's' : ''} · {alertes?.length ?? 0} au total
          </div>
        </div>
      </div>

      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>🔔 Toutes les alertes</div>
        </div>
        <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {alertes?.length === 0 && (
            <div style={{ padding: '20px 0', color: 'var(--leaf3)', fontSize: '11px' }}>
              ✅ Aucune alerte pour le moment.
            </div>
          )}
          {alertes?.map((a) => {
            const s = TYPE_STYLES[a.type] ?? TYPE_STYLES['info'];
            const isActive = a.status === 'ACTIVE';
            return (
              <div
                key={a._id}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '14px 16px', background: isActive ? s.bg : 'var(--clay)', border: '1px solid var(--border)', borderLeft: '3px solid ' + (isActive ? s.border : 'rgba(200,168,118,0.2)'), opacity: isActive ? 1 : 0.6 }}
              >
                <span style={{ fontSize: '18px', flexShrink: 0, marginTop: '2px' }}>
                  {TYPE_ICONS[a.type] ?? 'ℹ️'}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--cream)', fontWeight: 500 }}>{a.type.replace(/_/g,' ')}</span>
                    {isActive && (
                      <span style={{ width: '6px', height: '6px', background: 'var(--alert)', borderRadius: '50%', display: 'inline-block' }} />
                    )}
                  </div>
                  <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.6)', marginBottom: '4px' }}>{a.message}</div>
                  <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)', letterSpacing: '1px' }}>
                    {new Date(a.createdAt).toLocaleString('fr-FR')}
                  </div>
                </div>
                <div style={{ fontSize: '9px', padding: '3px 8px', letterSpacing: '1px', textTransform: 'uppercase', background: s.badge, color: s.badgeText, flexShrink: 0 }}>
                  {TYPE_LABELS[a.type] ?? 'INFO'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
