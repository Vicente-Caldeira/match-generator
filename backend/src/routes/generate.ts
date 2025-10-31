import { Router, Request, Response } from 'express';
import { OpenAIService } from '../services/openai.js';
import type { GenerateRequest, GenerateResponse, ErrorResponse } from '../types.js';

const router = Router();
const openaiService = new OpenAIService();

const EXPECTED_HEADER = 'match_id,period,frame,timestamp_s,frame_rate,ball_x,ball_y,ball_z,ball_speed,tA_1_x,tA_1_y,tA_1_vx,tA_1_vy,tA_1_o,tA_2_x,tA_2_y,tA_2_vx,tA_2_vy,tA_2_o,tA_3_x,tA_3_y,tA_3_vx,tA_3_vy,tA_3_o,tA_4_x,tA_4_y,tA_4_vx,tA_4_vy,tA_4_o,tA_5_x,tA_5_y,tA_5_vx,tA_5_vy,tA_5_o,tA_6_x,tA_6_y,tA_6_vx,tA_6_vy,tA_6_o,tA_7_x,tA_7_y,tA_7_vx,tA_7_vy,tA_7_o,tA_8_x,tA_8_y,tA_8_vx,tA_8_vy,tA_8_o,tA_9_x,tA_9_y,tA_9_vx,tA_9_vy,tA_9_o,tA_10_x,tA_10_y,tA_10_vx,tA_10_vy,tA_10_o,tA_11_x,tA_11_y,tA_11_vx,tA_11_vy,tA_11_o,tB_1_x,tB_1_y,tB_1_vx,tB_1_vy,tB_1_o,tB_2_x,tB_2_y,tB_2_vx,tB_2_vy,tB_2_o,tB_3_x,tB_3_y,tB_3_vx,tB_3_vy,tB_3_o,tB_4_x,tB_4_y,tB_4_vx,tB_4_vy,tB_4_o,tB_5_x,tB_5_y,tB_5_vx,tB_5_vy,tB_5_o,tB_6_x,tB_6_y,tB_6_vx,tB_6_vy,tB_6_o,tB_7_x,tB_7_y,tB_7_vx,tB_7_vy,tB_7_o,tB_8_x,tB_8_y,tB_8_vx,tB_8_vy,tB_8_o,tB_9_x,tB_9_y,tB_9_vx,tB_9_vy,tB_9_o,tB_10_x,tB_10_y,tB_10_vx,tB_10_vy,tB_10_o,tB_11_x,tB_11_y,tB_11_vx,tB_11_vy,tB_11_o,team_in_possession';
const EXPECTED_COLUMN_COUNT = EXPECTED_HEADER.split(',').length;

function validateCSV(csv: string): { valid: boolean; error?: string } {
  const lines = csv.trim().split('\n');

  if (lines.length < 2) {
    return { valid: false, error: 'CSV must contain header and at least one data row' };
  }

  const header = lines[0].trim();
  if (header !== EXPECTED_HEADER) {
    return { valid: false, error: 'CSV header does not match expected format' };
  }

  for (let i = 1; i < lines.length; i++) {
    const row = lines[i].trim();
    if (!row) continue;

    const columns = row.split(',');
    if (columns.length !== EXPECTED_COLUMN_COUNT) {
      return {
        valid: false,
        error: `Row ${i} has ${columns.length} columns, expected ${EXPECTED_COLUMN_COUNT}`
      };
    }

    // Validate numeric columns (skip match_id and team_in_possession)
    for (let j = 1; j < columns.length - 1; j++) {
      const value = parseFloat(columns[j]);
      if (!isFinite(value)) {
        return {
          valid: false,
          error: `Invalid numeric value at row ${i}, column ${j + 1}`
        };
      }
    }

    // Validate bounds for positions (x, y coordinates)
    // Ball and player positions
    const ballX = parseFloat(columns[5]);
    const ballY = parseFloat(columns[6]);

    if (Math.abs(ballX) > 52.5 || Math.abs(ballY) > 34) {
      return {
        valid: false,
        error: `Ball position out of bounds at row ${i}: (${ballX}, ${ballY})`
      };
    }

    // Check team A and B player positions (every 5th column starting from index 9 is x, next is y)
    for (let playerIdx = 0; playerIdx < 22; playerIdx++) {
      const xColIdx = 9 + playerIdx * 5;
      const yColIdx = 10 + playerIdx * 5;

      if (xColIdx < columns.length - 1) {
        const playerX = parseFloat(columns[xColIdx]);
        const playerY = parseFloat(columns[yColIdx]);

        if (Math.abs(playerX) > 52.5 || Math.abs(playerY) > 34) {
          return {
            valid: false,
            error: `Player position out of bounds at row ${i}: (${playerX}, ${playerY})`
          };
        }
      }
    }

    // Validate team_in_possession
    const possession = columns[columns.length - 1].trim();
    if (!['A', 'B', 'Unknown'].includes(possession)) {
      return {
        valid: false,
        error: `Invalid team_in_possession value: ${possession}`
      };
    }
  }

  return { valid: true };
}

router.post('/generate', async (req: Request<{}, {}, GenerateRequest>, res: Response<GenerateResponse | ErrorResponse>) => {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      res.status(400).json({
        error: 'Missing or invalid prompt field'
      });
      return;
    }

    console.log('Generating CSV for prompt:', prompt.substring(0, 100) + '...');

    const csv = await openaiService.generateCSV(prompt);

    // Validate the CSV
    const validation = validateCSV(csv);
    if (!validation.valid) {
      console.error('CSV validation failed:', validation.error);
      console.error('Generated CSV (first 500 chars):', csv.substring(0, 500));
      res.status(422).json({
        error: 'Generated CSV is invalid',
        details: validation.error
      });
      return;
    }

    res.json({ csv });
  } catch (error) {
    console.error('Error generating CSV:', error);
    res.status(500).json({
      error: 'Failed to generate CSV',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;
