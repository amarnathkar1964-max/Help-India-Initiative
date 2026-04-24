import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isWithinTrichy(lat: number, lng: number) {
  return lat >= 10.65 && lat <= 10.95 && lng >= 78.55 && lng <= 78.85;
}

export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Radius of earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export const getNeeds = () => JSON.parse(localStorage.getItem('needs') || '[]');
export const saveNeeds = (needs: any[]) => localStorage.setItem('needs', JSON.stringify(needs));
export const getVolunteers = () => JSON.parse(localStorage.getItem('volunteers') || '[]');
export const saveVolunteers = (vols: any[]) => localStorage.setItem('volunteers', JSON.stringify(vols));
export const getAlertLog = () => JSON.parse(localStorage.getItem('alertLog') || '[]');
export const saveAlertLog = (log: any[]) => localStorage.setItem('alertLog', JSON.stringify(log));
