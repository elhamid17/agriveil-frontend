// src/app/(auth)/register/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ApiError, apiClient } from '@/lib/api-client';
import { useIsMobile } from '@/hooks/use-is-mobile';

export default function RegisterPage() {
  const isMobile = useIsMobile();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors]       = useState<string[]>([]);
  const [form, setForm] = useState({
    tenant_name: '',
    first_name:  '',
    last_name:   '',
    email:       '',
    password:    '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setErrors([]);
    try {
      await apiClient('/auth/register', {
        method: 'POST',
        body:   JSON.stringify(form),
      });
      router.push('/login');
    } catch (err) {
      if (err instanceof ApiError) {
        const message = (err.body as { message?: unknown })?.message;
        if (Array.isArray(message)) {
          setErrors(message.filter((item): item is string => typeof item === 'string'));
        } else if (typeof message === 'string') {
          setErrors([message]);
        } else {
          setErrors([err.message ?? 'Erreur lors de l\'inscription.']);
        }
      } else {
        setErrors(['Erreur lors de l\'inscription. Vérifiez vos informations.']);
      }
    } finally {
      setIsLoading(false);
    }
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
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--soil)', padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '480px', background: 'var(--earth)', border: '1px solid var(--border)', padding: '40px' }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
          <div style={{ width: '36px', height: '36px', border: '2px solid var(--leaf2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🌿</div>
          <div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '22px', fontWeight: 900, color: 'var(--wheat)', lineHeight: 1 }}>Agriveil</div>
            <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase' }}>Plateforme agricole</div>
          </div>
        </div>

        <div style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', fontWeight: 700, color: 'var(--cream)', marginBottom: '8px' }}>Créer un compte</div>
        <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', marginBottom: '28px' }}>Inscrivez votre exploitation agricole</div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Nom de l&apos;exploitation */}
          <div>
            <label style={labelStyle}>Nom de l&apos;exploitation</label>
            <input name="tenant_name" value={form.tenant_name} onChange={handleChange} placeholder="Ferme Dubois" required style={inputStyle} />
          </div>

          {/* Prénom + Nom */}
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Prénom</label>
              <input name="first_name" value={form.first_name} onChange={handleChange} placeholder="Jean" required style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Nom</label>
              <input name="last_name" value={form.last_name} onChange={handleChange} placeholder="Dubois" required style={inputStyle} />
            </div>
          </div>

          {/* Email */}
          <div>
            <label style={labelStyle}>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="jean@ferme.com" required style={inputStyle} />
          </div>

          {/* Mot de passe */}
          <div>
            <label style={labelStyle}>Mot de passe</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="••••••••" required style={inputStyle} />
          </div>

          {errors.length > 0 && (
            <div style={{ fontSize: '11px', color: 'var(--alert)', background: 'rgba(192,57,43,0.1)', border: '1px solid rgba(192,57,43,0.3)', padding: '10px 14px' }}>
              {errors.map((error) => (
                <div key={error}>⚠️ {error}</div>
              ))}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            style={{ width: '100%', fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', padding: '12px', background: isLoading ? 'var(--bark)' : 'var(--leaf)', border: 'none', color: 'var(--cream)', cursor: isLoading ? 'not-allowed' : 'pointer', marginTop: '8px' }}
          >
            {isLoading ? 'Inscription en cours...' : 'Créer mon compte'}
          </button>

          <div style={{ textAlign: 'center', fontSize: '11px', color: 'rgba(200,168,118,0.5)' }}>
            Déjà un compte ?{' '}
            <a href="/login" style={{ color: 'var(--leaf2)', textDecoration: 'none' }}>Se connecter</a>
          </div>

        </form>
      </div>
    </div>
  );
}
