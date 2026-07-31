import { describe, expect, it } from 'vitest';
import { GAME, SCENES } from '../src/game/constants/gameConstants';

describe('game configuration', () => {
  it('uses the required 1280 × 720 reference', () => expect([GAME.width, GAME.height]).toEqual([1280, 720]));
  it('provides a world larger than the viewport', () => { expect(GAME.worldWidth).toBeGreaterThan(GAME.width); expect(GAME.worldHeight).toBeGreaterThan(GAME.height); });
  it('provides valid movement and camera values', () => { expect(GAME.playerSpeed).toBeGreaterThan(0); expect(GAME.cameraLerp).toBeGreaterThan(0); expect(GAME.cameraLerp).toBeLessThanOrEqual(1); });
  it('keeps every scene key unique', () => expect(new Set(Object.values(SCENES)).size).toBe(Object.values(SCENES).length));
});
