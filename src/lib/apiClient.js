import { findNearestBin } from '../data/binLocations.js';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3001";

export async function checkBackendHealth() {
  try {
    const res = await fetch(`${BACKEND_URL}/health`);
    const data = await res.json();
    return data.status === "ok";
  } catch (error) {
    return false;
  }
}

export async function classifyWasteItem(description, imageBase64) {
  const res = await fetch(`${BACKEND_URL}/api/classify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ description, imageBase64 })
  });

  if (!res.ok) {
    let errorMsg = "Classification failed. Please check your connection and retry.";
    try {
      const data = await res.json();
      if (data.error) errorMsg = data.error;
    } catch (e) {}
    throw new Error(errorMsg);
  }

  const result = await res.json();
  const nearestBin = findNearestBin(result.binType);
  if (nearestBin) {
    result.nearestBin = nearestBin;
  }

  return result;
}
