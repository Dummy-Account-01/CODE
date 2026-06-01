// src/utils/formatTimestamp.ts

export const formatTimestamp = (timestamp: number | null): string => {
  if (!timestamp) return '—';
  const date = new Date(timestamp);
  return date.toLocaleString(); // adjust as needed
};