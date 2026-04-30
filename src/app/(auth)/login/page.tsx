// src/app/(auth)/login/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { apiClient } from '@/lib/api-client';

interface LoginResponse {
  access_token: string;
}

export default function LoginPage() {
  const router   = useRouter();
  const login    = useAuthStore((state) => state.login);

  const [email,     setEmail]     = useState('');
  const [password,  setPassword]  = useState('');
  const [error,     setError]     = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const data = await apiClient<LoginResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      // Le JWT est décodé dans le store pour extraire les infos user
      login(data.access_token);
      router.push('/');

    } catch {
      setError('Email ou mot de passe incorrect.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--soil)' }}>
      <div style={{ width: '100%', maxWidth: '420px', background: 'var(--earth)', border: '1px solid var(--border)', padding: '40px' }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
          <div style={{ width: '36px', height: '36px', border: '2px solid var(--leaf2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            🌿
          </div>
          <div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '22px', fontWeight: 900, color: 'var(--wheat)', lineHeight: 1 }}>Agriveil</div>
            <div style={{ fontSize: '10px', color: 'rgba(200,168,118,0.5)', letterSpacing: '2px', textTransform: 'uppercase' }}>Plateforme agricole</div>
          </div>
        </div>

        <div style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', fontWeight: 700, color: 'var(--cream)', marginBottom: '8px' }}>
          Connexion
        </div>
        <div style={{ fontSize: '11px', color: 'rgba(200,168,118,0.5)', marginBottom: '28px' }}>
          Connectez-vous à votre espace agricole
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(200,168,118,0.5)', marginBottom: '6px' }}>Email</div>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              required
              style={{ width: '100%', fontFamily: 'DM Mono, monospace', fontSize: '12px', background: 'var(--clay)', border: '1px solid var(--border)', color: 'var(--cream)', padding: '10px 14px', outline: 'none' }}
            />
          </div>

          <div>
            <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(200,168,118,0.5)', marginBottom: '6px' }}>Mot de passe</div>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{ width: '100%', fontFamily: 'DM Mono, monospace', fontSize: '12px', background: 'var(--clay)', border: '1px solid var(--border)', color: 'var(--cream)', padding: '10px 14px', outline: 'none' }}
            />
          </div>

          {error && (
            <div style={{ fontSize: '11px', color: 'var(--alert)', background: 'rgba(192,57,43,0.1)', border: '1px solid rgba(192,57,43,0.3)', padding: '10px 14px' }}>
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            style={{ width: '100%', fontFamily: 'DM Mono, monospace', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', padding: '12px', background: isLoading ? 'var(--bark)' : 'var(--leaf)', border: 'none', color: 'var(--cream)', cursor: isLoading ? 'not-allowed' : 'pointer', transition: 'background .2s', marginTop: '8px' }}
          >
            {isLoading ? 'Connexion en cours...' : 'Se connecter'}
          </button>

          <div style={{ textAlign: 'center', fontSize: '11px', color: 'rgba(200,168,118,0.5)' }}>
            Pas encore de compte ?{' '}
            <a href="/register" style={{ color: 'var(--leaf2)', textDecoration: 'none' }}>
              Créer un compte
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
