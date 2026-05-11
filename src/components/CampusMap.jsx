import React, { useEffect, useRef, useState } from 'react';
import { BIN_LOCATIONS } from '../data/binLocations';

function CampusMap({ result }) {
  const mapRef = useRef(null);
  const containerRef = useRef(null);
  const markersRef = useRef({});
  const tooltipRef = useRef(null);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    if (!window.L) return;
    if (mapRef.current) return; // Prevent double init

    const L = window.L;
    
    // Initialize map
    const map = L.map(containerRef.current).setView([33.7712, 72.7615], 17);
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Create markers for all bins
    BIN_LOCATIONS.forEach(bin => {
      let colorClass = "bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]";
      let emoji = "🗑️";
      
      if (bin.binTypes.includes("Recyclable Bin")) {
        colorClass = "bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]";
        emoji = "♻️";
      }
      if (bin.binTypes.includes("Organic Bin")) {
        colorClass = "bg-amber-700 shadow-[0_0_15px_rgba(180,83,9,0.5)]";
        emoji = "🍃";
      }
      if (bin.binTypes.includes("E-Waste Drop Point")) {
        colorClass = "bg-purple-600 shadow-[0_0_15px_rgba(147,51,234,0.5)]";
        emoji = "📱";
      }

      const iconHtml = `
        <div class="w-12 h-12 rounded-full ${colorClass} text-white flex items-center justify-center text-xl border-2 border-white transition-all duration-300 transform hover:scale-110" id="marker-${bin.id}">
          ${emoji}
        </div>
      `;

      const divIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-bin-marker',
        iconSize: [48, 48],
        iconAnchor: [24, 24],
        popupAnchor: [0, -24]
      });

      const marker = L.marker([bin.lat, bin.lng], { icon: divIcon }).addTo(map);
      
      marker.bindPopup(`
        <div class="p-1 font-sans">
          <div class="font-mono text-xs text-gray-500 mb-1">${bin.id}</div>
          <div class="font-bold text-gray-800">${bin.name}</div>
          <div class="text-sm text-gray-600 mb-2">${bin.building}</div>
          <div class="flex flex-wrap gap-1 mb-2">
            ${bin.binTypes.map(t => `<span class="px-1.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] rounded border border-gray-200">${t}</span>`).join('')}
          </div>
          <div class="text-xs text-gray-500 italic">${bin.description}</div>
        </div>
      `);

      markersRef.current[bin.id] = { marker, bin, defaultIcon: divIcon, iconHtml };
    });

    setMapReady(true);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapReady || !mapRef.current || !window.L) return;

    const map = mapRef.current;
    const L = window.L;

    // Reset all markers first
    Object.values(markersRef.current).forEach(({ marker, iconHtml }) => {
      marker.setOpacity(result ? 0.3 : 1.0);
      
      // Remove any existing pulse classes
      const el = marker.getElement();
      if (el) {
        const innerDiv = el.querySelector('div');
        if (innerDiv) innerDiv.classList.remove('marker-pulse', 'scale-110');
      }
    });

    // Remove existing tooltip
    if (tooltipRef.current) {
      map.removeLayer(tooltipRef.current);
      tooltipRef.current = null;
    }

    if (result) {
      // Highlight matching markers
      const matchingMarkers = Object.values(markersRef.current).filter(({ bin }) => 
        bin.binTypes.includes(result.binType)
      );

      matchingMarkers.forEach(({ marker }) => {
        marker.setOpacity(1.0);
        const el = marker.getElement();
        if (el) {
          const innerDiv = el.querySelector('div');
          if (innerDiv) innerDiv.classList.add('marker-pulse', 'scale-110');
        }
      });

      // Handle nearest bin
      if (result.nearestBin) {
        const nearestMarkerData = markersRef.current[result.nearestBin.id];
        if (nearestMarkerData) {
          // Add tooltip
          const tooltip = L.tooltip({
            permanent: true,
            direction: 'top',
            className: 'bg-green-600 text-white font-bold border-none rounded shadow-lg px-2 py-1 text-xs',
            offset: [0, -28]
          })
          .setContent('NEAREST ↑')
          .setLatLng([result.nearestBin.lat, result.nearestBin.lng])
          .addTo(map);

          tooltipRef.current = tooltip;

          // Pan to nearest
          map.flyTo([result.nearestBin.lat, result.nearestBin.lng], 18, { duration: 1.2 });
        }
      }
    } else {
      map.flyTo([33.7712, 72.7615], 17, { duration: 1.2 });
    }
  }, [result, mapReady]);

  // Determine banner
  let bannerClass = "hidden";
  let bannerText = "";

  if (result) {
    if (result.isRecyclable) {
      bannerClass = "bg-blue-600 text-white";
      bannerText = "♻️ Drop your item at any BLUE bin — nearest highlighted on map";
    } else if (result.category === "Organic") {
      bannerClass = "bg-amber-700 text-white";
      bannerText = "🍃 Use the BROWN organic bin at the Cafeteria";
    } else if (result.category === "E-Waste") {
      bannerClass = "bg-purple-600 text-white";
      bannerText = "📱 Take to the E-Waste drop point — ask admin for location";
    } else {
      bannerClass = "bg-green-600 text-white"; // Green bin for general
      bannerText = "🗑️ Use the nearest GREEN general waste bin";
    }
  }

  return (
    <div id="campus-map" className="w-full max-w-[640px] mx-auto bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden relative">
      <div className={`absolute top-4 left-4 right-4 z-[400] p-3 rounded-lg shadow-md font-bold text-sm text-center transition-opacity duration-300 ${bannerClass}`}>
        {bannerText}
      </div>
      <div ref={containerRef} className="w-full h-[420px] bg-gray-100 z-0"></div>
    </div>
  );
}

export default CampusMap;
