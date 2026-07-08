import { describe, expect, it } from 'vitest';
import { formatNumber, formatTimeLabel } from '@/utils/format';

describe('format utilities', () => {
  it('formats large numbers correctly', () => {
    expect(formatNumber(1200000)).toBe('1.2M');
    expect(formatNumber(2500)).toBe('2.5k');
    expect(formatNumber(530)).toBe('530');
  });

  it('formats timestamps to label', () => {
    expect(formatTimeLabel(1680000000000)).toContain(':');
  });
});
