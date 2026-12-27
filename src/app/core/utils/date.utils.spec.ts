import { describe, expect, it } from 'vitest';
import { parseDate } from './date.utils';

describe('parseDate', () => {
  it('interprets date-only values as local calendar dates', () => {
    const date = parseDate('2026-06-12');

    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(5);
    expect(date.getDate()).toBe(12);
  });

  it('preserves ISO timestamps', () => {
    expect(parseDate('2026-06-12T10:30:00.000Z').toISOString())
      .toBe('2026-06-12T10:30:00.000Z');
  });
});
