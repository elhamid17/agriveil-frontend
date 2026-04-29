'use client';

import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { useRouter } from 'next/navigation';
import { useProvisionDevice } from '@/hooks/use-capteurs';
import { useParcelles } from '@/hooks/use-parcelles';
import { useAuthStore } from '@/store/auth-store';

export default function ProvisionPage() {
  const isMobile = useIsMobile();
  const router  = useRouter();
  const { user } = useAuthStore();
  const { mutate: provision, isPending, isError } = useProvisionDevice();
  const { data: parcelles } = useParcelles();

  // Mise à jour du state pour inclure les propriétés techniques obligatoires
   const [form, setForm] = useState({
  name:              '',
  parcelle_id:       '',
  zone_id:           '',
  hardware_type:     'ESP32' as const,
  sensor_type:       'MULTI' as const, // Utilise "MULTI" et "as const"
  capabilities:      ['WIFI', 'BLE'],
  firmware_version:  '1.0.0',
});
  const [result, setResult] = useState<{
    qr_token: string;
    device_id: string;
  } | null>(null);

  // Seul l'admin peut accéder à cette page
  if (user?.role !== 'SUPER_ADMIN') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '400px', gap: '16px' }}>
        <div style={{ fontSize: '48px' }}>🔒</div>
        <div style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', color: 'var(--cream)' }}>Accès refusé</div>
        <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)' }}>Cette page est réservée aux administrateurs.</div>
        <button
          onClick={() => router.push('/')}
          style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', padding: '8px 18px', cursor: 'pointer', border: '1px solid var(--border)', background: 'transparent', color: 'var(--sand)', textTransform: 'uppercase' }}
        >
          ← Retour au dashboard
        </button>
      </div>
    );
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // L'appel Mutation utilise maintenant l'objet form complet respectant ProvisionDevicePayload
    provision(form, {
      onSuccess: (data) => {
        setResult(data);
        setForm({ 
          name: '', 
          parcelle_id: '', 
          zone_id: '',
          hardware_type: 'ESP32' as const,
          sensor_type: 'MULTI' as const, // Utilise "MULTI" et "as const",
          capabilities: ['WIFI', 'BLE'],
          firmware_version: '1.0.0'
        });
      },
    });
  }

  const inputStyle = {
    width: '100%', fontFamily: 'DM Mono, monospace', fontSize: '12px',
    background: 'var(--clay)', border: '1px solid var(--border)',
    color: 'var(--cream)', padding: '10px 14px', outline: 'none',
  };

  const labelStyle = {
    fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase' as const,
    color: 'rgba(200,168,118,0.5)', marginBottom: '6px', display: 'block',
  };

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
            Provisionner un capteur
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            Génère un QR code pour un nouveau capteur ESP32 — Admin seulement
          </div>
        </div>
        <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', padding: '6px 12px', background: 'rgba(192,57,43,0.15)', color: 'var(--alert)', border: '1px solid rgba(192,57,43,0.3)' }}>
          🔑 ADMIN
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>

        {/* Formulaire */}
        <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>⚙️ Configuration matérielle</div>
          </div>
          <div style={{ padding: '24px' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

              <div>
                <label style={labelStyle}>Nom du capteur</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Ex: Capteur Zone A1"
                  required
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Parcelle de destination</label>
                <select
                  name="parcelle_id"
                  value={form.parcelle_id}
                  onChange={handleChange}
                  required
                  style={{ ...inputStyle, cursor: 'pointer' }}
                >
                  <option value="">Sélectionner une parcelle</option>
                  {parcelles?.map(p => (
                    <option key={p._id} value={p._id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={labelStyle}>ID Zone</label>
                  <input
                    name="zone_id"
                    value={form.zone_id}
                    onChange={handleChange}
                    placeholder="Ex: zone-a1"
                    required
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Hardware</label>
                  <input
                    name="hardware_type"
                    value={form.hardware_type}
                    disabled
                    style={{ ...inputStyle, opacity: 0.6, cursor: 'not-allowed' }}
                  />
                </div>
              </div>

              {isError && (
                <div style={{ fontSize: '11px', color: 'var(--alert)', background: 'rgba(192,57,43,0.1)', border: '1px solid rgba(192,57,43,0.3)', padding: '10px 14px' }}>
                  ⚠️ Erreur lors du provisionnement. Vérifiez les types de données.
                </div>
              )}

              <button
                type="submit"
                disabled={isPending}
                style={{ width: '100%', fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', padding: '12px', background: isPending ? 'var(--bark)' : 'var(--leaf)', border: 'none', color: 'var(--cream)', cursor: isPending ? 'not-allowed' : 'pointer', marginTop: '8px' }}
              >
                {isPending ? 'Génération en cours...' : 'Générer le QR Code'}
              </button>
            </form>
          </div>
        </div>

        {/* Résultat QR */}
        <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>📱 QR Code généré</div>
          </div>
          <div style={{ padding: '24px' }}>
            {result ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                {/* QR Code visuel */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', padding: '24px', borderRadius: '4px' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '80px', lineHeight: 1, marginBottom: '8px' }}>📷</div>
                    <div style={{ fontSize: '9px', color: '#666', letterSpacing: '1px', textTransform: 'uppercase' }}>Prêt à scanner</div>
                  </div>
                </div>

                {/* Infos */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ background: 'var(--clay)', border: '1px solid var(--border)', padding: '12px 14px' }}>
                    <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '4px' }}>Device ID (Base de données)</div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: 'var(--cream)', wordBreak: 'break-all' }}>{result.device_id}</div>
                  </div>
                  <div style={{ background: 'var(--clay)', border: '1px solid var(--border)', padding: '12px 14px' }}>
                    <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '4px' }}>QR Token (Appairage)</div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: 'var(--wheat)', wordBreak: 'break-all' }}>{result.qr_token}</div>
                  </div>
                </div>

                <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.4)', letterSpacing: '1px', lineHeight: 1.6 }}>
                  ⚠️ Attention : Ce token est unique. Une fois le capteur configuré avec cet ID, il sera lié à la parcelle choisie.
                </div>

                <button
                  onClick={() => setResult(null)}
                  style={{ width: '100%', fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', padding: '10px', background: 'transparent', border: '1px solid var(--border)', color: 'var(--sand)', cursor: 'pointer' }}
                >
                  + Provisionner un autre appareil
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '300px', gap: '12px', color: 'rgba(200,168,118,0.3)' }}>
                <div style={{ fontSize: '48px' }}>📱</div>
                <div style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase' }}>En attente de génération</div>
                <div style={{ fontSize: '10px', textAlign: 'center', lineHeight: 1.6, maxWidth: '200px' }}>
                  Remplissez le profil technique pour générer l&apos;identifiant unique.
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </>
  );
}