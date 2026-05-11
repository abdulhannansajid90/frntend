export const BIN_LOCATIONS = [
  {
    id: "BIN-001",
    name: "Main Gate Entrance",
    building: "Main Block",
    lat: 33.7718,
    lng: 72.7614,
    binTypes: ["Recyclable Bin", "General Waste Bin"],
    description: "Blue + Green bins near gate"
  },
  {
    id: "BIN-002",
    name: "CS & IT Block",
    building: "CS Department",
    lat: 33.7712,
    lng: 72.7621,
    binTypes: ["Recyclable Bin", "General Waste Bin", "E-Waste Drop Point"],
    description: "Blue, Green, and Purple bins at the entrance"
  },
  {
    id: "BIN-003",
    name: "Cafeteria / Dining Hall",
    building: "Cafeteria",
    lat: 33.7708,
    lng: 72.7618,
    binTypes: ["Recyclable Bin", "General Waste Bin", "Organic Bin"],
    description: "Blue, Green, and Brown bins inside cafeteria"
  },
  {
    id: "BIN-004",
    name: "Central Library",
    building: "Library Block",
    lat: 33.7715,
    lng: 72.7609,
    binTypes: ["Recyclable Bin", "General Waste Bin"],
    description: "Blue + Green bins near the stairs"
  },
  {
    id: "BIN-005",
    name: "Admin & Auditorium Block",
    building: "Admin Block",
    lat: 33.7720,
    lng: 72.7605,
    binTypes: ["Recyclable Bin", "General Waste Bin"],
    description: "Blue + Green bins near reception"
  },
  {
    id: "BIN-006",
    name: "Sports Ground",
    building: "Sports Area",
    lat: 33.7703,
    lng: 72.7625,
    binTypes: ["Recyclable Bin", "General Waste Bin"],
    description: "Blue + Green bins near seating area"
  },
  {
    id: "BIN-007",
    name: "Girls Hostel Block",
    building: "Girls Hostel",
    lat: 33.7725,
    lng: 72.7630,
    binTypes: ["Recyclable Bin", "General Waste Bin"],
    description: "Blue + Green bins at the entrance"
  },
  {
    id: "BIN-008",
    name: "Parking & Boys Hostel",
    building: "Boys Hostel",
    lat: 33.7700,
    lng: 72.7600,
    binTypes: ["Recyclable Bin", "General Waste Bin"],
    description: "Blue + Green bins near parking lot"
  }
];

// Haversine formula
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

export function findNearestBin(binType, userLat = 33.7718, userLng = 72.7614) {
  const matchingBins = BIN_LOCATIONS.filter(b => b.binTypes.includes(binType));
  if (matchingBins.length === 0) return null;

  let nearest = matchingBins[0];
  let minDistance = calculateDistance(userLat, userLng, nearest.lat, nearest.lng);

  for (let i = 1; i < matchingBins.length; i++) {
    const dist = calculateDistance(userLat, userLng, matchingBins[i].lat, matchingBins[i].lng);
    if (dist < minDistance) {
      minDistance = dist;
      nearest = matchingBins[i];
    }
  }

  return nearest;
}
