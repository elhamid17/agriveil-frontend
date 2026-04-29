// src/app/(dashboard)/capteurs/claim/page.tsx
'use client';

import { useState } from 'react';
import { useIsMobile } from '@/hooks/use-is-mobile';
import { useRouter } from 'next/navigation';
import { useClaimCapteur } from '@/hooks/use-capteurs';
import { useParcelles } from '@/hooks/use-parcelles';

export default function ClaimCapteurPage() {
  const isMobile = useIsMobile();
  const router = useRouter();
  const { mutate: claim, isPending, isSuccess, isError } = useClaimCapteur();
  const { data: parcelles } = useParcelles();

  const [form, setForm] = useState({
    qr_token:    '',
    name:        '',
    parcelle_id: '',
    zone_id:     '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    claim(form, {
      onSuccess: () => {
        setTimeout(() => router.push('/capteurs'), 1500);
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
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <button
            onClick={() => router.back()}
            style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', letterSpacing: '1px', background: 'transparent', border: '1px solid var(--border)', color: 'rgba(200,168,118,0.5)', padding: '4px 10px', cursor: 'pointer', marginBottom: '12px', textTransform: 'uppercase' }}
          >
            ← Retour
          </button>
          <div style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 900, color: 'var(--cream)', lineHeight: 1, marginBottom: '6px' }}>
            Associer un capteur
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', letterSpacing: '1px' }}>
            Scannez le QR code du capteur ESP32 pour l&apos;associer à une parcelle
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>

        {/* Formulaire */}
        <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>📡 Informations du capteur</div>
          </div>
          <div style={{ padding: '24px' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

              {/* QR Token */}
              <div>
                <label style={labelStyle}>Token QR Code</label>
                <input
                  name="qr_token"
                  value={form.qr_token}
                  onChange={handleChange}
                  placeholder="Scannez ou entrez le token du capteur"
                  required
                  style={inputStyle}
                />
                <div style={{ fontSize: '9px', color: 'rgba(200,168,118,0.35)', marginTop: '4px', letterSpacing: '1px' }}>
                  Trouvé sur l&apos;étiquette du capteur ESP32
                </div>
              </div>

              {/* Nom du capteur */}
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

              {/* Parcelle */}
              <div>
                <label style={labelStyle}>Parcelle</label>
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

              {/* Zone */}
              <div>
                <label style={labelStyle}>Zone</label>
                <input
                  name="zone_id"
                  value={form.zone_id}
                  onChange={handleChange}
                  placeholder="Ex: zone-a1"
                  required
                  style={inputStyle}
                />
              </div>

              {/* Messages */}
              {isError && (
                <div style={{ fontSize: '11px', color: 'var(--alert)', background: 'rgba(192,57,43,0.1)', border: '1px solid rgba(192,57,43,0.3)', padding: '10px 14px' }}>
                  ⚠️ Erreur — Token invalide ou capteur déjà associé.
                </div>
              )}

              {isSuccess && (
                <div style={{ fontSize: '11px', color: 'var(--leaf3)', background: 'rgba(74,124,89,0.1)', border: '1px solid rgba(74,124,89,0.3)', padding: '10px 14px' }}>
                  ✅ Capteur associé avec succès ! Redirection...
                </div>
              )}

              <button
                type="submit"
                disabled={isPending || isSuccess}
                style={{ width: '100%', fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', padding: '12px', background: isPending || isSuccess ? 'var(--bark)' : 'var(--leaf)', border: 'none', color: 'var(--cream)', cursor: isPending || isSuccess ? 'not-allowed' : 'pointer', marginTop: '8px' }}
              >
                {isPending ? 'Association en cours...' : 'Associer le capteur'}
              </button>
            </form>
          </div>
        </div>

        {/* Instructions */}
        <div style={{ background: 'var(--earth)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '15px', fontWeight: 700, color: 'var(--cream)' }}>📋 Instructions</div>
          </div>
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              { step: '01', title: 'Allumez le capteur', desc: 'Assurez-vous que le capteur ESP32 est alimenté et en mode configuration (LED bleue clignotante).' },
              { step: '02', title: 'Scannez le QR code', desc: 'Utilisez l\'application mobile ou un scanner QR pour lire le code sur l\'étiquette du capteur.' },
              { step: '03', title: 'Remplissez le formulaire', desc: 'Entrez le token QR, donnez un nom au capteur et sélectionnez la parcelle et la zone.' },
              { step: '04', title: 'Confirmez l\'association', desc: 'Le capteur apparaîtra dans votre liste et commencera à envoyer des données en temps réel.' },
            ].map(item => (
              <div key={item.step} style={{ display: 'flex', gap: '16px' }}>
                <div style={{ fontFamily: 'Fraunces, serif', fontSize: '28px', fontWeight: 900, color: 'rgba(200,168,118,0.15)', lineHeight: 1, flexShrink: 0, minWidth: '40px' }}>
                  {item.step}
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--cream)', marginBottom: '4px', fontWeight: 500 }}>{item.title}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}
