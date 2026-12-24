import { describe, expect, it } from 'vitest';
import { CHURCHES } from './churches';
import { completedFast } from './fasting';

const greek = CHURCHES.greek;

describe('completedFast', () => {
  it('is set on the first day after a fast ends, and only then', () => {
    expect(completedFast({ year: 2026, month: 12, day: 24 }, greek)).toBeNull(); // last day of the fast
    expect(completedFast({ year: 2026, month: 12, day: 25 }, greek)).toBe('nativityFast');
    expect(completedFast({ year: 2026, month: 12, day: 26 }, greek)).toBeNull();
  });

  it('completes Holy Week on Pascha, but Great Lent only passes into Holy Week', () => {
    // Orthodox Pascha 2026 is 12 April.
    expect(completedFast({ year: 2026, month: 4, day: 12 }, greek)).toBe('holyWeek');
    for (let day = 1; day <= 11; day++) {
      expect(completedFast({ year: 2026, month: 4, day }, greek), `April ${day}`).toBeNull();
    }
  });
});
