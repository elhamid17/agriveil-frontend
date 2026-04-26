// src/components/map/ParcelleMap.tsx
'use client';

import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

interface Parcelle {
  id: string;
  nom: string;
  culture: string;
  surface: number;
  longitude: number;
  latitude: number;
  statut: 'active' | 'inactive';
}

const MOCK_PARCELLES: Parcelle[] = [
  { id: '1', nom: 'Parcelle Nord', culture: 'Maïs', surface: 4.5, longitude: 5.7245, latitude: 45.1885, statut: 'active' },
  { id: '2', nom: 'Parcelle Sud', culture: 'Blé', surface: 2.8, longitude: 5.7189, latitude: 45.1820, statut: 'active' },
  { id: '3', nom: 'Parcelle Est', culture: 'Tournesol', surface: 6.1, longitude: 5.7312, latitude: 45.1856, statut: 'inactive' },
];

export default function ParcelleMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      center: [5.7245, 45.1856],
      zoom: 13,
    });

    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Ajouter un marqueur par parcelle
    MOCK_PARCELLES.forEach((parcelle) => {
      const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(`
        <div style="font-family: sans-serif; padding: 4px;">
          <strong>${parcelle.nom}</strong><br/>
          🌱 ${parcelle.culture} · ${parcelle.surface} ha<br/>
          <span style="color: ${parcelle.statut === 'active' ? 'green' : 'gray'}">
            ● ${parcelle.statut}
          </span>
        </div>
      `);

      new mapboxgl.Marker({
        color: parcelle.statut === 'active' ? '#16a34a' : '#9ca3af',
      })
        .setLngLat([parcelle.longitude, parcelle.latitude])
        .setPopup(popup)
        .addTo(map.current!);
    });

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  return (
    <div
      ref={mapContainer}
      style={{ width: '100%', height: '450px', borderRadius: '12px' }}
    />
  );
}