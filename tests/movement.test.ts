import { describe, expect, it } from 'vitest';
import { clampPosition, normalizeMovement, velocityFromInput } from '../src/game/utils/movement';

describe('movement utilities', () => {
  it('keeps a null vector unchanged', () => expect(normalizeMovement({ x: 0, y: 0 })).toEqual({ x: 0, y: 0 }));
  it('normalizes a movement vector', () => expect(normalizeMovement({ x: 3, y: 4 })).toEqual({ x: 0.6, y: 0.8 }));
  it('keeps diagonal speed constant', () => {
    const velocity = velocityFromInput({ x: 1, y: 1 }, 250);
    expect(Math.hypot(velocity.x, velocity.y)).toBeCloseTo(250);
  });
  it('clamps a position inside bounds with margin', () => {
    expect(clampPosition({ x: -20, y: 900 }, { x: 0, y: 0, width: 800, height: 600 }, 20)).toEqual({ x: 20, y: 580 });
  });
});
