'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

export default function EthiopiaMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Initialize Leaflet map instance
    // Remove zoom buttons and attribution text as required
    const map = L.map(mapContainerRef.current, {
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false, // Prevents intercepting page scroll
      doubleClickZoom: false,
      boxZoom: false,
      keyboard: false
    });

    mapRef.current = map;

    // Load a very clean, high-contrast, minimalist tile layer (CartoDB Positron)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 18,
    }).addTo(map);

    // Fetch and draw the Ethiopia country boundary from our public GeoJSON file
    fetch('/ethiopia.geojson')
      .then((res) => res.json())
      .then((geojsonData) => {
        const boundaryLayer = L.geoJSON(geojsonData, {
          style: () => ({
            color: '#2e7d4f',      // stroke: #2e7d4f
            weight: 2,             // stroke thickness
            fillColor: '#86efac',  // light green fill color
            fillOpacity: 0.15      // low opacity fill
          })
        }).addTo(map);

        // Automatically fit bounds based on the coordinates of the loaded GeoJSON
        map.fitBounds(boundaryLayer.getBounds(), {
          padding: [12, 12]
        });
      })
      .catch((err) => {
        console.error('Failed to load Ethiopia GeoJSON boundary:', err);
        // Fallback center view if the geojson is unreachable
        map.setView([9.145, 40.4896], 5.5);
      });

    // Locations requested by user
    const markersData = [
      {
        name: 'Addis Ababa',
        coords: [8.9806, 38.7578] as [number, number],
        description: 'Capital City & Commercial Export HQ'
      },
      {
        name: 'Dire Dawa',
        coords: [9.6009, 41.8661] as [number, number],
        description: 'Eastern Livestock & Trade Logistics Hub'
      },
      {
        name: 'Hawassa',
        coords: [7.0620, 38.4760] as [number, number],
        description: 'Southern Coffee Sourcing & Washing Stations'
      }
    ];

    // Draw custom styled circle markers for each city location
    markersData.forEach((marker) => {
      L.circleMarker(marker.coords, {
        radius: 7,
        fillColor: '#d97706', // gold-orange fill color matching brand accent
        color: '#ffffff',     // white outline
        weight: 2,            // outline thickness
        fillOpacity: 0.95     // high marker opacity for visibility
      })
        .addTo(map)
        .bindPopup(
          `<div style="font-family: 'Inter', sans-serif; text-align: left; min-width: 140px;">
            <h4 style="margin: 0; font-weight: 700; color: #022c22; font-size: 13px;">${marker.name}</h4>
            <p style="margin: 4px 0 0; color: #57534e; font-size: 11px; line-height: 1.3;">${marker.description}</p>
          </div>`
        );
    });

    // Responsive adaptation using ResizeObserver on the map's wrapper container
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(mapContainerRef.current);

    // Cleanup Leaflet instance and event listeners upon unmounting
    return () => {
      resizeObserver.disconnect();
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[320px] rounded-2xl overflow-hidden border border-stone-200/80 shadow-inner">
      {/* Map DOM Element */}
      <div ref={mapContainerRef} className="absolute inset-0 w-full h-full z-10 bg-stone-50" />
      
      {/* Minimal corner overlay indicator replacing default map labels */}
      <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[9px] font-mono font-bold text-stone-500 z-20 border border-stone-200/60 shadow-xs pointer-events-none uppercase tracking-wide">
        Active Export Locations
      </div>
    </div>
  );
}
