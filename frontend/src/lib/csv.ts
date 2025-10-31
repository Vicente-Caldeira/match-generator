import type { Snapshot, Team } from './schema';

const EXPECTED_HEADER = 'match_id,period,frame,timestamp_s,frame_rate,ball_x,ball_y,ball_z,ball_speed,tA_1_x,tA_1_y,tA_1_vx,tA_1_vy,tA_1_o,tA_2_x,tA_2_y,tA_2_vx,tA_2_vy,tA_2_o,tA_3_x,tA_3_y,tA_3_vx,tA_3_vy,tA_3_o,tA_4_x,tA_4_y,tA_4_vx,tA_4_vy,tA_4_o,tA_5_x,tA_5_y,tA_5_vx,tA_5_vy,tA_5_o,tA_6_x,tA_6_y,tA_6_vx,tA_6_vy,tA_6_o,tA_7_x,tA_7_y,tA_7_vx,tA_7_vy,tA_7_o,tA_8_x,tA_8_y,tA_8_vx,tA_8_vy,tA_8_o,tA_9_x,tA_9_y,tA_9_vx,tA_9_vy,tA_9_o,tA_10_x,tA_10_y,tA_10_vx,tA_10_vy,tA_10_o,tA_11_x,tA_11_y,tA_11_vx,tA_11_vy,tA_11_o,tB_1_x,tB_1_y,tB_1_vx,tB_1_vy,tB_1_o,tB_2_x,tB_2_y,tB_2_vx,tB_2_vy,tB_2_o,tB_3_x,tB_3_y,tB_3_vx,tB_3_vy,tB_3_o,tB_4_x,tB_4_y,tB_4_vx,tB_4_vy,tB_4_o,tB_5_x,tB_5_y,tB_5_vx,tB_5_vy,tB_5_o,tB_6_x,tB_6_y,tB_6_vx,tB_6_vy,tB_6_o,tB_7_x,tB_7_y,tB_7_vx,tB_7_vy,tB_7_o,tB_8_x,tB_8_y,tB_8_vx,tB_8_vy,tB_8_o,tB_9_x,tB_9_y,tB_9_vx,tB_9_vy,tB_9_o,tB_10_x,tB_10_y,tB_10_vx,tB_10_vy,tB_10_o,tB_11_x,tB_11_y,tB_11_vx,tB_11_vy,tB_11_o,team_in_possession';

export function toSnapshot(csv: string): Snapshot {
  const lines = csv.trim().split('\n');

  if (lines.length < 2) {
    throw new Error('CSV must contain header and at least one data row');
  }

  const header = lines[0].trim();
  if (header !== EXPECTED_HEADER) {
    throw new Error('CSV header does not match expected format');
  }

  // Parse first data row
  const dataRow = lines[1].trim().split(',').map(v => v.trim());

  if (dataRow.length !== EXPECTED_HEADER.split(',').length) {
    throw new Error(`Expected ${EXPECTED_HEADER.split(',').length} columns, got ${dataRow.length}`);
  }

  let idx = 0;

  const snapshot: Snapshot = {
    match_id: dataRow[idx++],
    period: parseFloat(dataRow[idx++]),
    frame: parseFloat(dataRow[idx++]),
    timestamp_s: parseFloat(dataRow[idx++]),
    frame_rate: parseFloat(dataRow[idx++]),
    ball: {
      x: parseFloat(dataRow[idx++]),
      y: parseFloat(dataRow[idx++]),
      z: parseFloat(dataRow[idx++]),
      speed: parseFloat(dataRow[idx++]),
    },
    teamA: {},
    teamB: {},
    team_in_possession: 'Unknown' as 'A' | 'B' | 'Unknown',
  };

  // Parse Team A (11 players)
  for (let i = 1; i <= 11; i++) {
    snapshot.teamA[i] = {
      x: parseFloat(dataRow[idx++]),
      y: parseFloat(dataRow[idx++]),
      vx: parseFloat(dataRow[idx++]),
      vy: parseFloat(dataRow[idx++]),
      o: parseFloat(dataRow[idx++]),
    };
  }

  // Parse Team B (11 players)
  for (let i = 1; i <= 11; i++) {
    snapshot.teamB[i] = {
      x: parseFloat(dataRow[idx++]),
      y: parseFloat(dataRow[idx++]),
      vx: parseFloat(dataRow[idx++]),
      vy: parseFloat(dataRow[idx++]),
      o: parseFloat(dataRow[idx++]),
    };
  }

  // Parse possession
  const possession = dataRow[idx++];
  if (possession === 'A' || possession === 'B' || possession === 'Unknown') {
    snapshot.team_in_possession = possession;
  } else {
    throw new Error(`Invalid team_in_possession: ${possession}`);
  }

  return snapshot;
}

export function fromSnapshot(snapshot: Snapshot): string {
  const dataRow: (string | number)[] = [
    snapshot.match_id,
    snapshot.period,
    snapshot.frame,
    snapshot.timestamp_s,
    snapshot.frame_rate,
    snapshot.ball.x,
    snapshot.ball.y,
    snapshot.ball.z,
    snapshot.ball.speed,
  ];

  // Add Team A
  for (let i = 1; i <= 11; i++) {
    const player = snapshot.teamA[i];
    if (player) {
      dataRow.push(player.x, player.y, player.vx, player.vy, player.o);
    } else {
      dataRow.push(0, 0, 0, 0, 0);
    }
  }

  // Add Team B
  for (let i = 1; i <= 11; i++) {
    const player = snapshot.teamB[i];
    if (player) {
      dataRow.push(player.x, player.y, player.vx, player.vy, player.o);
    } else {
      dataRow.push(0, 0, 0, 0, 0);
    }
  }

  dataRow.push(snapshot.team_in_possession);

  return `${EXPECTED_HEADER}\n${dataRow.join(',')}`;
}

export function parseTeamData(team: Team): Array<{ shirt: number; x: number; y: number; vx: number; vy: number; o: number }> {
  return Object.entries(team).map(([shirt, data]) => ({
    shirt: parseInt(shirt),
    ...data,
  }));
}
