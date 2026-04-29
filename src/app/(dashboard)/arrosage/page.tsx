'use client';

import { useRules, useToggleRule } from '@/hooks/use-rules';
import { useIsMobile } from '@/hooks/use-is-mobile';

const SCHEDULE = [
  { time: '06:00', zone: 'Zone A — Blé Nord',    dur: '30 MIN · 840L',  tag: 'next',   tagLabel: 'PROCHAIN' },
  { time: '12:00', zone: 'Zone D — Maïs Est',    dur: '15 MIN · 420L',  tag: 'auto',   tagLabel: 'AUTO' },
  { time: '19:00', zone: 'Zone C — Légumes Sud', dur: '20 MIN · 560L',  tag: 'auto',   tagLabel: 'AUTO' },
  { time: '02:00', zone: 'Zone A — Blé Nord',    dur: '45 MIN · 1200L', tag: 'manual', tagLabel: 'MANUEL' },
];

function ToggleButton({ id, active }: { id: string; active: boolean }) {
  const { mutate } = useToggleRule(id);
  return (
    <div
      onClick={() => mutate(active ? 'INACTIVE' : 'ACTIVE')}
      style={{ width: '36px', height: '20px', background: active ? 'var(--water)' : 'rgba(200,168,118,0.15)', borderRadius: '10px', border: `1px solid ${active ? 'var(--water)' : 'var(--border)'}`, cursor: 'pointer', position: 'relative', transition: 'background .2s', flexShrink: 0 }}
    >
      <div style={{ position: 'absolute', top: '3px', left: active ? '17px' : '3px', width: '12px', height: '12px', background: '#fff', borderRadius: '50%', transition: 'left .2s' }} />
    </div>
  );
}

export default function ArrosagePage() {
  const isMobile = useIsMobile();
  const { data: regles, isLoading, isError } = useRules();

  if (isLoading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'rgba(200,168,118,0.4)', fontSize: '11px', letterSpacing: '2px' }}>Chargement des règles...</div>;
  if (isError)   return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--alert)', fontSize: '11px' }}>⚠️ Impossible de charger les règles.</div>;

  const actives = regles?.filter(r => r.status === 'ACTIVE').length ?? 0;

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>Arrosage Automatique</div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>{actives} règles actives · {regles?.length ?? 0} au total</div>
        </div>
        <button style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--leaf)', background: 'var(--leaf)', color: 'var(--cream)', textTransform: 'uppercase' }}>
          + Nouvelle règle
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '3fr 1fr', gap: '20px' }}>
        <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>⚙️ Règles configurées</div>
          </div>
          <div style={{ padding: '0 20px' }}>
            {regles?.map((r, i) => {
              const isActive = r.status === 'ACTIVE';
              const firstCond = r.conditions?.[0];
              const firstAction = r.actions?.[0];

              return (
                <div key={r._id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '18px 0', borderBottom: i < (regles.length - 1) ? '1px solid var(--border)' : 'none', borderLeft: `3px solid ${isActive ? 'var(--water2)' : 'transparent'}`, paddingLeft: isActive ? '13px' : '0', marginLeft: isActive ? '-20px' : '0', transition: 'all .2s' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', background: isActive ? 'rgba(58,122,191,0.15)' : 'rgba(200,168,118,0.08)', border: `1px solid ${isActive ? 'rgba(58,122,191,0.3)' : 'var(--border)'}`, flexShrink: 0 }}>💧</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', color: 'var(--cream)', marginBottom: '3px' }}>{r.name}</div>
                    <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)', marginBottom: '2px' }}>
                      Zone {r.zone_id} · {r.time_start || 'Pas d\'heure'} · {firstAction?.duration_min || 0} min
                    </div>
                    <div style={{ fontSize: '10px', color: 'var(--sky)' }}>
                      Condition : {firstCond ? `${firstCond.metric} ${firstCond.operator} ${firstCond.value}` : 'Aucune'}
                    </div>
                  </div>
                  <ToggleButton id={r._id} active={isActive} />
                  <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', padding: '4px 10px', background: isActive ? 'rgba(58,122,191,0.15)' : 'rgba(200,168,118,0.05)', color: isActive ? 'var(--sky)' : 'rgba(200,168,118,0.35)', border: `1px solid ${isActive ? 'rgba(58,122,191,0.3)' : 'var(--border)'}`, minWidth: '80px', textAlign: 'center' }}>
                    ● {isActive ? 'ACTIF' : 'INACTIF'}
                  </div>
                  <span style={{ fontSize: '12px', color: 'var(--sand)', opacity: .6, cursor: 'pointer', flexShrink: 0 }}>Modifier →</span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>📅 Planning du jour</div>
          </div>
          <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {SCHEDULE.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', background: 'var(--clay)', border: `1px solid ${s.tag === 'next' ? 'var(--leaf)' : 'var(--border)'}`, cursor: 'pointer' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '18px', fontWeight: 700, color: 'var(--wheat)', minWidth: '50px' }}>{s.time}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '11px', color: 'var(--cream)', marginBottom: '2px' }}>{s.zone}</div>
                  <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>{s.dur}</div>
                </div>
                <div style={{ fontSize: '9px', padding: '3px 8px', textTransform: 'uppercase', letterSpacing: '1px', background: s.tag === 'auto' ? 'rgba(74,124,89,0.2)' : s.tag === 'next' ? 'rgba(58,122,191,0.2)' : 'rgba(200,168,118,0.15)', color: s.tag === 'auto' ? 'var(--leaf3)' : s.tag === 'next' ? 'var(--sky)' : 'var(--sand)' }}>
                  {s.tagLabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}