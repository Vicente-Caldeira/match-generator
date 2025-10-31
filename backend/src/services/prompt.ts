export const SYSTEM_PROMPT = `You fill in football tracking data templates. Return ONLY the completed CSV line (no header, no markdown, no explanations).`;

export const USER_PROMPT_TEMPLATE = (naturalDescription: string) => `
Scenario: "${naturalDescription}"

Fill in this template with realistic positions for the scenario. Pitch: x∈[-52.5,52.5]m, y∈[-34,34]m. Team A attacks left-to-right. Set velocities to 0. Choose A, B, or Unknown for possession.

Template (replace VALUES with numbers):
match_id,period,frame,timestamp_s,frame_rate,ball_x,ball_y,ball_z,ball_speed,tA_1_x,tA_1_y,tA_1_vx,tA_1_vy,tA_1_o,tA_2_x,tA_2_y,tA_2_vx,tA_2_vy,tA_2_o,tA_3_x,tA_3_y,tA_3_vx,tA_3_vy,tA_3_o,tA_4_x,tA_4_y,tA_4_vx,tA_4_vy,tA_4_o,tA_5_x,tA_5_y,tA_5_vx,tA_5_vy,tA_5_o,tA_6_x,tA_6_y,tA_6_vx,tA_6_vy,tA_6_o,tA_7_x,tA_7_y,tA_7_vx,tA_7_vy,tA_7_o,tA_8_x,tA_8_y,tA_8_vx,tA_8_vy,tA_8_o,tA_9_x,tA_9_y,tA_9_vx,tA_9_vy,tA_9_o,tA_10_x,tA_10_y,tA_10_vx,tA_10_vy,tA_10_o,tA_11_x,tA_11_y,tA_11_vx,tA_11_vy,tA_11_o,tB_1_x,tB_1_y,tB_1_vx,tB_1_vy,tB_1_o,tB_2_x,tB_2_y,tB_2_vx,tB_2_vy,tB_2_o,tB_3_x,tB_3_y,tB_3_vx,tB_3_vy,tB_3_o,tB_4_x,tB_4_y,tB_4_vx,tB_4_vy,tB_4_o,tB_5_x,tB_5_y,tB_5_vx,tB_5_vy,tB_5_o,tB_6_x,tB_6_y,tB_6_vx,tB_6_vy,tB_6_o,tB_7_x,tB_7_y,tB_7_vx,tB_7_vy,tB_7_o,tB_8_x,tB_8_y,tB_8_vx,tB_8_vy,tB_8_o,tB_9_x,tB_9_y,tB_9_vx,tB_9_vy,tB_9_o,tB_10_x,tB_10_y,tB_10_vx,tB_10_vy,tB_10_o,tB_11_x,tB_11_y,tB_11_vx,tB_11_vy,tB_11_o,team_in_possession
gen1,1,1,0.04,25,VALUES_HERE

Output ONLY the filled line starting with "gen1,1,1,0.04,25," - nothing else.
`;
