/**
 * Cache manager utilities for handling TTL and validation
 */

const CACHE_TTL = 3600000; // 1 hour in milliseconds
const VALID_ID_MIN = 1;
const VALID_ID_MAX = 826; // Maximum character ID in Rick & Morty API

/**
 * Check if a character ID is valid
 */
export const isValidId = (id: number | string): boolean => {
  const numId = typeof id === 'string' ? parseInt(id, 10) : id;
  return !isNaN(numId) && numId >= VALID_ID_MIN && numId <= VALID_ID_MAX;
};

/**
 * Check if a cache entry has expired based on TTL
 */
export const isExpired = (timestamp: number, ttl: number = CACHE_TTL): boolean => {
  return Date.now() - timestamp > ttl;
};

/**
 * Get time remaining until cache expiration (in milliseconds)
 */
export const getTimeToExpiration = (timestamp: number, ttl: number = CACHE_TTL): number => {
  const remaining = ttl - (Date.now() - timestamp);
  return Math.max(0, remaining);
};

/**
 * Format expiration time for display
 */
export const formatExpirationTime = (timestamp: number, ttl: number = CACHE_TTL): string => {
  const remaining = getTimeToExpiration(timestamp, ttl);
  const minutes = Math.floor(remaining / 60000);
  
  if (minutes === 0) return 'Expiring soon';
  if (minutes < 60) return `${minutes}m`;
  
  const hours = Math.floor(minutes / 60);
  return `${hours}h`;
};

export const CACHE_TTL_MS = CACHE_TTL;
