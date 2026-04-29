// src/components/map/ParcelleMap.tsx
'use client';

import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useParcelles } from '@/hooks/use-parcelles';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

export default function ParcelleMap() {
  const { data: parcelles } = useParcelles();
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);

  useEffect(() => {
    if (!MAPBOX_TOKEN) return;
    if (map.current || !mapContainer.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      center: [5.7245, 45.1856],
      zoom: 13,
    });

    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    return () => {
      markers.current.forEach((m) => m.remove());
      markers.current = [];
      map.current?.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    if (!map.current) return;

    markers.current.forEach((m) => m.remove());
    markers.current = [];

    const withCoords = (parcelles ?? []).filter(
      (p) =>
        typeof p.longitude === 'number' &&
        typeof p.latitude === 'number',
    );

    for (const p of withCoords) {
      const popupNode = document.createElement('div');
      popupNode.style.fontFamily = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
      popupNode.style.padding = '6px 8px';
      popupNode.style.fontSize = '12px';

      const title = document.createElement('div');
      title.style.fontWeight = '700';
      title.textContent = p.name;

      const meta = document.createElement('div');
      meta.style.marginTop = '4px';
      meta.textContent = `🌱 ${p.culture_type} · ${p.surface_ha ?? 0} ha`;

      const status = document.createElement('div');
      status.style.marginTop = '4px';
      status.style.color = p.status === 'ACTIVE' ? '#16a34a' : '#6b7280';
      status.textContent = `● ${p.status}`;

      popupNode.appendChild(title);
      popupNode.appendChild(meta);
      popupNode.appendChild(status);

      const popup = new mapboxgl.Popup({ offset: 25 }).setDOMContent(popupNode);

      const marker = new mapboxgl.Marker({
        color: p.status === 'ACTIVE' ? '#16a34a' : '#9ca3af',
      })
        .setLngLat([p.longitude!, p.latitude!])
        .setPopup(popup)
        .addTo(map.current);

      markers.current.push(marker);
    }

    if (withCoords.length > 0) {
      const bounds = new mapboxgl.LngLatBounds();
      for (const p of withCoords) bounds.extend([p.longitude!, p.latitude!]);
      map.current.fitBounds(bounds, { padding: 60, maxZoom: 15, duration: 0 });
    }
  }, [parcelles]);

  if (!MAPBOX_TOKEN) {
    return (
      <div
        style={{
          width: '100%',
          height: '450px',
          borderRadius: '12px',
          background: 'var(--soil)',
          border: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'rgba(200,168,118,0.5)',
          fontSize: '11px',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          padding: '16px',
          textAlign: 'center',
        }}
      >
        Map indisponible — configure `NEXT_PUBLIC_MAPBOX_TOKEN`.
      </div>
    );
  }

  return (
    <div
      ref={mapContainer}
      style={{ width: '100%', height: '450px', borderRadius: '12px' }}
    />
  );
}