import { describe, it, expect } from 'vitest';
import {
  isValidId,
  isExpired,
  getTimeToExpiration,
  formatExpirationTime,
  CACHE_TTL_MS,
} from '../features/characters/utils/cacheManager';

describe('Cache Manager Utils', () => {
  describe('isValidId', () => {
    it('should accept valid string IDs', () => {
      expect(isValidId('1')).toBe(true);
      expect(isValidId('100')).toBe(true);
      expect(isValidId('826')).toBe(true);
    });

    it('should accept valid numeric IDs', () => {
      expect(isValidId(1)).toBe(true);
      expect(isValidId(100)).toBe(true);
      expect(isValidId(826)).toBe(true);
    });

    it('should reject invalid IDs', () => {
      expect(isValidId(0)).toBe(false);
      expect(isValidId(827)).toBe(false);
      expect(isValidId(-1)).toBe(false);
      expect(isValidId('abc')).toBe(false);
      expect(isValidId('')).toBe(false);
      expect(isValidId('0')).toBe(false);
    });
  });

  describe('isExpired', () => {
    it('should return false for recent cache', () => {
      const now = Date.now();
      expect(isExpired(now)).toBe(false);
    });

    it('should return true for expired cache', () => {
      const oldTime = Date.now() - CACHE_TTL_MS - 1000; // 1 second past TTL
      expect(isExpired(oldTime)).toBe(true);
    });

    it('should use default TTL when not provided', () => {
      const oneHourAgo = Date.now() - (3600000 - 1000); // 1 hour - 1 second
      expect(isExpired(oneHourAgo)).toBe(false);

      const oneHourAndOneSecAgo = Date.now() - (3600000 + 1000);
      expect(isExpired(oneHourAndOneSecAgo)).toBe(true);
    });

    it('should respect custom TTL', () => {
      const fiveMinutesAgo = Date.now() - 300000;
      expect(isExpired(fiveMinutesAgo, 600000)).toBe(false); // 10 min TTL
      expect(isExpired(fiveMinutesAgo, 60000)).toBe(true); // 1 min TTL
    });
  });

  describe('getTimeToExpiration', () => {
    it('should return remaining time until expiration', () => {
      const tenMinutesAgo = Date.now() - 600000;
      const remaining = getTimeToExpiration(tenMinutesAgo);
      expect(remaining).toBeGreaterThan(0);
      expect(remaining).toBeLessThanOrEqual(CACHE_TTL_MS - 600000);
    });

    it('should return 0 for expired cache', () => {
      const twoHoursAgo = Date.now() - 7200000;
      expect(getTimeToExpiration(twoHoursAgo)).toBe(0);
    });
  });

  describe('formatExpirationTime', () => {
    it('should format recent cache as "Expiring soon"', () => {
      const almostExpired = Date.now() - (CACHE_TTL_MS - 1000);
      const formatted = formatExpirationTime(almostExpired);
      expect(formatted).toBe('Expiring soon');
    });

    it('should format minutes correctly', () => {
      const thirtyMinutesAgo = Date.now() - 1800000; // 30 minutes
      const formatted = formatExpirationTime(thirtyMinutesAgo);
      expect(formatted).toBe('30m');
    });

    it('should format hours correctly', () => {
      const fiveMinutesAgo = Date.now() - 300000; // 5 minutes
      const formatted = formatExpirationTime(fiveMinutesAgo);
      expect(formatted).toMatch(/\d{2}m/); // Should be ~55 minutes remaining
    });
  });
});
