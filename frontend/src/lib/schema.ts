export type PlayerPoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  o: number;
};

export type Team = {
  [shirt: number]: PlayerPoint;
};

export interface Snapshot {
  match_id: string;
  period: number;
  frame: number;
  timestamp_s: number;
  frame_rate: number;
  ball: {
    x: number;
    y: number;
    z: number;
    speed: number;
  };
  teamA: Team;
  teamB: Team;
  team_in_possession: 'A' | 'B' | 'Unknown';
}

// Validation
export function isValidSnapshot(snapshot: unknown): snapshot is Snapshot {
  if (!snapshot || typeof snapshot !== 'object') return false;

  const s = snapshot as Partial<Snapshot>;

  return (
    typeof s.match_id === 'string' &&
    typeof s.period === 'number' &&
    typeof s.frame === 'number' &&
    typeof s.timestamp_s === 'number' &&
    typeof s.frame_rate === 'number' &&
    s.ball !== undefined &&
    typeof s.ball.x === 'number' &&
    typeof s.ball.y === 'number' &&
    typeof s.ball.z === 'number' &&
    typeof s.ball.speed === 'number' &&
    s.teamA !== undefined &&
    s.teamB !== undefined &&
    (s.team_in_possession === 'A' || s.team_in_possession === 'B' || s.team_in_possession === 'Unknown')
  );
}
