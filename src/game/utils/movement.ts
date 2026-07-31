export interface Vector2Like { x: number; y: number }
export interface Bounds { x: number; y: number; width: number; height: number }

export function normalizeMovement(input: Vector2Like): Vector2Like {
  const length = Math.hypot(input.x, input.y);
  if (length === 0) return { x: 0, y: 0 };
  return { x: input.x / length, y: input.y / length };
}

export function velocityFromInput(input: Vector2Like, speed: number): Vector2Like {
  const direction = normalizeMovement(input);
  return { x: direction.x * speed, y: direction.y * speed };
}

export function clampPosition(position: Vector2Like, bounds: Bounds, margin = 0): Vector2Like {
  return {
    x: Math.min(Math.max(position.x, bounds.x + margin), bounds.x + bounds.width - margin),
    y: Math.min(Math.max(position.y, bounds.y + margin), bounds.y + bounds.height - margin),
  };
}
