import OpenAI from 'openai';
import { TACTICAL_KNOWLEDGE } from './tactical-knowledge.js';

const MAX_RETRIES = 3;
const INITIAL_BACKOFF_MS = 1000;

export class OpenAIService {
  private client: OpenAI | null = null;

  constructor() {
    // Don't initialize here - do it lazily in generateCSV
    console.log('[OpenAIService] Constructor called');
  }

  private isConfigured(): boolean {
    const apiKey = process.env.OPENAI_API_KEY;
    return !!apiKey && apiKey !== 'sk-your-key-here';
  }

  private ensureClient(): void {
    if (!this.client && this.isConfigured()) {
      const apiKey = process.env.OPENAI_API_KEY!;
      console.log('[OpenAIService] Initializing OpenAI client with key:', apiKey.substring(0, 15) + '...');
      this.client = new OpenAI({ apiKey });
    }
  }

  async generateCSV(matchPrompt: string): Promise<string> {
    if (!this.isConfigured()) {
      // Return dummy CSV if OpenAI is not configured
      console.log('OpenAI not configured, using dummy data');
      return this.getDummyCSV(matchPrompt);
    }

    this.ensureClient();
    console.log('OpenAI IS configured, calling API with JSON mode...');
    let lastError: Error | null = null;

    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
      try {
        const csv = await this.callOpenAI(matchPrompt);
        return csv;
      } catch (error) {
        lastError = error as Error;
        console.error(`OpenAI API error (attempt ${attempt + 1}/${MAX_RETRIES}):`, error);

        // Check if we should retry
        if (this.shouldRetry(error) && attempt < MAX_RETRIES - 1) {
          const backoffMs = INITIAL_BACKOFF_MS * Math.pow(2, attempt);
          console.warn(`OpenAI request failed, retrying in ${backoffMs}ms...`);
          await this.sleep(backoffMs);
          continue;
        }

        // If we shouldn't retry or it's the last attempt, fall back to dummy data
        console.warn('All OpenAI attempts failed, falling back to dummy data');
        return this.getDummyCSV(matchPrompt);
      }
    }

    // Fallback
    console.warn('Failed to generate with OpenAI, using dummy data');
    return this.getDummyCSV(matchPrompt);
  }

  private async callOpenAI(matchPrompt: string): Promise<string> {
    if (!this.client) {
      throw new Error('OpenAI client not initialized');
    }

    console.log('Calling OpenAI API with GPT-5 (high reasoning effort)...');

    try {
      // Use new GPT-5 API with reasoning
      const response = await (this.client as any).responses.create({
        model: 'gpt-5',
        reasoning: { effort: 'medium' },  // Balanced speed and quality
        input: [
          {
            role: 'user',
            content: `You are a football tactics expert. Use the following tactical knowledge to generate realistic match positions:

${TACTICAL_KNOWLEDGE}

Scenario: "${matchPrompt}"

Generate realistic positions for this scenario. Return a JSON object with:
- "ball": {"x": number, "y": number} - ball position in meters
- "teamA": array of 11 objects with {"x": number, "y": number} - Team A players (GK first, then defenders, midfielders, forwards)
- "teamB": array of 11 objects with {"x": number, "y": number} - Team B players (GK first, then defenders, midfielders, forwards)
- "possession": "A" or "B" or "Unknown"

Pitch dimensions: x∈[-52.5,52.5]m, y∈[-34,34]m. Team A attacks left-to-right (+x).

CRITICAL:
- Apply tactical knowledge above
- BREAK SYMMETRY: Add ±1-3m variance to positions
- INTERTWINE teams (attackers among defenders)
- Respect set-piece rules exactly (penalty: ball at x=41.5, y=0; all players outside box)
- No perfect geometric shapes - make it look like a real match snapshot

Return ONLY valid JSON, no explanation.`
          }
        ]
      });

      console.log('GPT-5 response received successfully');
      let text = (response as any).output_text ?? '{}';
      console.log('Response length:', text.length, 'characters');

      // Extract JSON from response (GPT-5 may include reasoning before JSON)
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        text = jsonMatch[0];
        console.log('Extracted JSON from response');
      }

      // Clean up markdown code blocks if present
      text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

      // Parse JSON and convert to CSV
      let data;
      try {
        data = JSON.parse(text);
      } catch (parseError) {
        console.error('JSON parse failed. Raw response:', text.substring(0, 500));
        throw new Error('Invalid JSON response from GPT-5');
      }

      return this.jsonToCSV(data);
    } catch (error: any) {
      console.error('OpenAI API call failed:', error.message);
      if (error.status) {
        console.error('HTTP Status:', error.status);
      }
      if (error.code) {
        console.error('Error code:', error.code);
      }
      throw error;
    }
  }

  private jsonToCSV(data: any): string {
    const HEADER = 'match_id,period,frame,timestamp_s,frame_rate,ball_x,ball_y,ball_z,ball_speed,tA_1_x,tA_1_y,tA_1_vx,tA_1_vy,tA_1_o,tA_2_x,tA_2_y,tA_2_vx,tA_2_vy,tA_2_o,tA_3_x,tA_3_y,tA_3_vx,tA_3_vy,tA_3_o,tA_4_x,tA_4_y,tA_4_vx,tA_4_vy,tA_4_o,tA_5_x,tA_5_y,tA_5_vx,tA_5_vy,tA_5_o,tA_6_x,tA_6_y,tA_6_vx,tA_6_vy,tA_6_o,tA_7_x,tA_7_y,tA_7_vx,tA_7_vy,tA_7_o,tA_8_x,tA_8_y,tA_8_vx,tA_8_vy,tA_8_o,tA_9_x,tA_9_y,tA_9_vx,tA_9_vy,tA_9_o,tA_10_x,tA_10_y,tA_10_vx,tA_10_vy,tA_10_o,tA_11_x,tA_11_y,tA_11_vx,tA_11_vy,tA_11_o,tB_1_x,tB_1_y,tB_1_vx,tB_1_vy,tB_1_o,tB_2_x,tB_2_y,tB_2_vx,tB_2_vy,tB_2_o,tB_3_x,tB_3_y,tB_3_vx,tB_3_vy,tB_3_o,tB_4_x,tB_4_y,tB_4_vx,tB_4_vy,tB_4_o,tB_5_x,tB_5_y,tB_5_vx,tB_5_vy,tB_5_o,tB_6_x,tB_6_y,tB_6_vx,tB_6_vy,tB_6_o,tB_7_x,tB_7_y,tB_7_vx,tB_7_vy,tB_7_o,tB_8_x,tB_8_y,tB_8_vx,tB_8_vy,tB_8_o,tB_9_x,tB_9_y,tB_9_vx,tB_9_vy,tB_9_o,tB_10_x,tB_10_y,tB_10_vx,tB_10_vy,tB_10_o,tB_11_x,tB_11_y,tB_11_vx,tB_11_vy,tB_11_o,team_in_possession';

    // Helper to safely convert to number with fallback
    const toNum = (val: any, fallback = 0): number => {
      const num = Number(val);
      return isFinite(num) ? num : fallback;
    };

    const row: (string | number)[] = [
      'gen_' + Date.now(),
      1,
      1,
      0.04,
      25,
      toNum(data.ball?.x, 0),
      toNum(data.ball?.y, 0),
      0,
      0
    ];

    // Add Team A players
    for (let i = 0; i < 11; i++) {
      const player = data.teamA?.[i] ?? { x: 0, y: 0 };
      row.push(
        toNum(player.x, -40 + i * 5), // fallback to spread positions
        toNum(player.y, (i % 3 - 1) * 10),
        0,
        0,
        90
      );
    }

    // Add Team B players
    for (let i = 0; i < 11; i++) {
      const player = data.teamB?.[i] ?? { x: 0, y: 0 };
      row.push(
        toNum(player.x, 40 - i * 5), // fallback to spread positions
        toNum(player.y, (i % 3 - 1) * 10),
        0,
        0,
        270
      );
    }

    row.push(data.possession ?? 'Unknown');

    return `${HEADER}\n${row.join(',')}`;
  }

  private shouldRetry(error: unknown): boolean {
    if (error && typeof error === 'object' && 'status' in error) {
      const status = (error as { status: number }).status;
      // Retry on rate limit (429) or server errors (5xx)
      return status === 429 || (status >= 500 && status < 600);
    }
    return false;
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private getDummyCSV(matchPrompt: string): string {
    // Generate a plausible dummy CSV based on common scenarios
    const lowerPrompt = matchPrompt.toLowerCase();

    let ball_x = 0, ball_y = 0;
    let teamA_positions: number[][] = [];
    let teamB_positions: number[][] = [];
    let possession: 'A' | 'B' | 'Unknown' = 'Unknown';

    // Simple heuristics for common scenarios
    if (lowerPrompt.includes('corner')) {
      ball_x = lowerPrompt.includes('right') ? 45 : -45;
      ball_y = lowerPrompt.includes('right') ? 30 : 30;
      possession = 'A';
      teamA_positions = [
        [-45, 0], [-35, -10], [-20, 5], [-5, 20], [10, 10],
        [20, 0], [30, -5], [40, -10], [20, 20], [35, 10], [ball_x - 2, ball_y]
      ];
      teamB_positions = [
        [45, -2], [30, -20], [15, -5], [0, 10], [-10, 15],
        [-20, 0], [-30, -10], [-40, -20], [-15, -25], [5, -15], [0, -30]
      ];
    } else if (lowerPrompt.includes('attack')) {
      ball_x = 20;
      ball_y = 0;
      possession = 'A';
      teamA_positions = [
        [-45, 0], [-30, -10], [-30, 10], [-15, -15], [-15, 15],
        [0, -10], [0, 10], [15, -5], [ball_x, ball_y], [25, 10], [30, -8]
      ];
      teamB_positions = [
        [50, 0], [35, -15], [35, 15], [20, -20], [20, 20],
        [10, -10], [10, 10], [5, 0], [-5, -12], [-5, 12], [-15, 0]
      ];
    } else {
      // Default: mid-field scenario
      ball_x = 0;
      ball_y = 0;
      possession = 'Unknown';
      teamA_positions = [
        [-45, 0], [-35, -10], [-35, 10], [-20, -15], [-20, 15],
        [-5, -10], [-5, 10], [10, 0], [20, -12], [20, 12], [15, 0]
      ];
      teamB_positions = [
        [45, 0], [35, -10], [35, 10], [20, -15], [20, 15],
        [5, -10], [5, 10], [-10, 0], [-20, -12], [-20, 12], [-15, 0]
      ];
    }

    const header = 'match_id,period,frame,timestamp_s,frame_rate,ball_x,ball_y,ball_z,ball_speed,tA_1_x,tA_1_y,tA_1_vx,tA_1_vy,tA_1_o,tA_2_x,tA_2_y,tA_2_vx,tA_2_vy,tA_2_o,tA_3_x,tA_3_y,tA_3_vx,tA_3_vy,tA_3_o,tA_4_x,tA_4_y,tA_4_vx,tA_4_vy,tA_4_o,tA_5_x,tA_5_y,tA_5_vx,tA_5_vy,tA_5_o,tA_6_x,tA_6_y,tA_6_vx,tA_6_vy,tA_6_o,tA_7_x,tA_7_y,tA_7_vx,tA_7_vy,tA_7_o,tA_8_x,tA_8_y,tA_8_vx,tA_8_vy,tA_8_o,tA_9_x,tA_9_y,tA_9_vx,tA_9_vy,tA_9_o,tA_10_x,tA_10_y,tA_10_vx,tA_10_vy,tA_10_o,tA_11_x,tA_11_y,tA_11_vx,tA_11_vy,tA_11_o,tB_1_x,tB_1_y,tB_1_vx,tB_1_vy,tB_1_o,tB_2_x,tB_2_y,tB_2_vx,tB_2_vy,tB_2_o,tB_3_x,tB_3_y,tB_3_vx,tB_3_vy,tB_3_o,tB_4_x,tB_4_y,tB_4_vx,tB_4_vy,tB_4_o,tB_5_x,tB_5_y,tB_5_vx,tB_5_vy,tB_5_o,tB_6_x,tB_6_y,tB_6_vx,tB_6_vy,tB_6_o,tB_7_x,tB_7_y,tB_7_vx,tB_7_vy,tB_7_o,tB_8_x,tB_8_y,tB_8_vx,tB_8_vy,tB_8_o,tB_9_x,tB_9_y,tB_9_vx,tB_9_vy,tB_9_o,tB_10_x,tB_10_y,tB_10_vx,tB_10_vy,tB_10_o,tB_11_x,tB_11_y,tB_11_vx,tB_11_vy,tB_11_o,team_in_possession';

    const dataRow = [
      'dummy123', '1', '1', '0.04', '25',
      ball_x.toFixed(1), ball_y.toFixed(1), '0', '0',
      ...teamA_positions.flatMap(([x, y]) => [x.toFixed(1), y.toFixed(1), '0', '0', '90']),
      ...teamB_positions.flatMap(([x, y]) => [x.toFixed(1), y.toFixed(1), '0', '0', '270']),
      possession
    ].join(',');

    return `${header}\n${dataRow}`;
  }
}
