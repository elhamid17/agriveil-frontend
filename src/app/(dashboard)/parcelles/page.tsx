'use client';

import { useParcelles } from '@/hooks/use-parcelles';

export default function ParcellesPage() {
  const { data: parcelles, isLoading, isError } = useParcelles();

  if (isLoading) return <p>Chargement des parcelles...</p>;
  if (isError)   return <p>Erreur lors du chargement.</p>;

  return (
    <ul>
      {parcelles?.map((p) => (
        <li key={p.id}>
          {p.nom} — {p.surface} ha — {p.culture}
        </li>
      ))}
    </ul>
  );
}