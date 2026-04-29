'use client';

import { useIsMobile } from '@/hooks/use-is-mobile';
import { useRouter } from 'next/navigation';
import { useParcelles } from '@/hooks/use-parcelles';
import dynamic from 'next/dynamic';

const ParcelleMap = dynamic(() => import('@/components/map/ParcelleMap'), {
  ssr: false,
  loading: () => (
    <div style={{ width: '100%', height: '450px', background: '#151008', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(200,168,118,0.4)', fontSize: '11px', letterSpacing: '2px' }}>
      CHARGEMENT DE LA CARTE...
    </div>
  ),
});

export default function ParcellesPage() {
  const isMobile = useIsMobile();
  const router = useRouter();
  const { data: parcelles, isLoading, isError } = useParcelles();

  if (isLoading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'rgba(200,168,118,0.4)', fontSize: '11px', letterSpacing: '2px' }}>Chargement des parcelles...</div>;
  if (isError)   return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--alert)', fontSize: '11px' }}>⚠️ Impossible de charger les parcelles.</div>;

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>Mes Parcelles</div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            {parcelles?.filter(p => p.status === 'ACTIVE').length} actives · {parcelles?.length} au total
          </div>
        </div>
        <button 
          onClick={() => router.push('/parcelles/nouvelle')}
          style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--leaf)', background: 'var(--leaf)', color: 'var(--cream)', textTransform: 'uppercase' }}
        >
          + Nouvelle parcelle
        </button>
      </div>

      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>🗺️ Carte satellite</div>
          <span style={{ fontSize: '10px', color: 'var(--sand)', cursor: 'pointer', letterSpacing: '1px', textTransform: 'uppercase', opacity: .6 }}>PLEIN ÉCRAN →</span>
        </div>
        <div style={{ padding: '20px' }}>
          <ParcelleMap />
        </div>
      </div>

      <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>🌾 Liste des parcelles</div>
        </div>
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
          {parcelles?.map((p, i) => (
            <div 
              key={p._id} 
              onClick={() => router.push(`/parcelles/${p._id}`)}
              style={{ display: 'flex', alignItems: isMobile ? 'flex-start' : 'center', flexDirection: isMobile ? 'column' : 'row', gap: '12px', padding: '16px 0', borderBottom: i < (parcelles.length - 1) ? '1px solid var(--border)' : 'none', cursor: 'pointer' }}
            >
              <div style={{ width: '4px', height: '48px', background: p.status === 'ACTIVE' ? 'var(--leaf2)' : 'rgba(200,168,118,0.2)', borderRadius: '2px', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '16px', fontWeight: 700, color: 'var(--cream)', marginBottom: '4px' }}>{p.name}</div>
                <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)' }}>{p.culture_type} · {p.surface_ha ?? 0} ha</div>
              </div>
              <div style={{ textAlign: 'center', minWidth: '80px' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', fontWeight: 900, color: 'var(--leaf3)', lineHeight: 1 }}>
                  {p.active_devices_count > 0 ? '--' : 'N/A'}
                </div>
                <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.4)', letterSpacing: '1px', textTransform: 'uppercase' }}>Humidité sol</div>
              </div>
              <div style={{ 
                fontSize: '9px', 
                letterSpacing: '2px', 
                textTransform: 'uppercase', 
                padding: '4px 10px', 
                background: p.status === 'ACTIVE' ? 'rgba(74,124,89,0.2)' : 'rgba(200,168,118,0.08)', 
                color: p.status === 'ACTIVE' ? 'var(--leaf3)' : 'rgba(200,168,118,0.4)', 
                border: `1px solid ${p.status === 'ACTIVE' ? 'rgba(74,124,89,0.4)' : 'var(--border)'}` 
              }}>
                ● {p.status}
              </div>
              <span
                style={{ fontSize: '12px', color: 'var(--sand)', opacity: .6 }}
              >
                Voir →
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}