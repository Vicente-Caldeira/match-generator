# Football Match Visualizer

A full-stack application that generates and visualizes football (soccer) match situations using AI. Describe a match scenario in natural language, and the system will generate realistic player and ball positions on a scaled pitch.

## Features

- **AI-Powered Generation**: Uses GPT-5 to generate realistic match situations from natural language descriptions
- **Visual Pitch Rendering**: SVG-based pitch with accurate scaling (105m × 68m)
- **22 Player Tracking**: Full 11v11 visualization with shirt numbers
- **Velocity Visualization**: Toggle-able velocity vectors for all players
- **CSV Import/Export**: Load existing tracking data from CSV files
- **Responsive UI**: Clean, modern interface built with React and Tailwind CSS
- **Fallback Mode**: Works without OpenAI API key (generates dummy data for testing)

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **SVG** for pitch rendering

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **OpenAI API** (GPT-5) for match generation
- **CORS** enabled for cross-origin requests

## Project Structure

```
/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Pitch.tsx          # Main pitch visualization
│   │   │   ├── Sidebar.tsx        # Input form and controls
│   │   │   ├── PlayerIcon.tsx     # Player rendering component
│   │   │   └── FileDropCSV.tsx    # CSV upload component
│   │   ├── lib/
│   │   │   ├── csv.ts             # CSV parsing/serialization
│   │   │   ├── schema.ts          # TypeScript types
│   │   │   └── draw.ts            # Coordinate transformations
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── generate.ts        # POST /api/generate endpoint
│   │   ├── services/
│   │   │   ├── openai.ts          # OpenAI API wrapper
│   │   │   └── prompt.ts          # System prompts
│   │   ├── server.ts
│   │   └── types.ts
│   ├── package.json
│   └── tsconfig.json
├── .env.example
├── pnpm-workspace.yaml
└── README.md
```

## Getting Started

### Prerequisites

- **Node.js** 18+ and **pnpm** installed
- **OpenAI API key** (optional - app works in demo mode without it)

### Installation

1. Clone the repository or copy the project files

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   # Copy the example env file
   cp .env.example .env

   # Edit .env and add your OpenAI API key
   # OPENAI_API_KEY=sk-your-key-here
   # PORT=3001
   ```

   **Note**: If you don't have an OpenAI API key, the app will still work in demo mode, generating plausible dummy data based on your prompts.

### Running the Application

#### Option 1: Run both frontend and backend together
```bash
pnpm dev
```

#### Option 2: Run separately
```bash
# Terminal 1 - Backend
pnpm dev:backend

# Terminal 2 - Frontend
pnpm dev:frontend
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:3001

### Building for Production

```bash
# Build both projects
pnpm build

# Or build individually
pnpm build:backend
pnpm build:frontend
```

## Usage

### Generating Match Situations

1. In the left sidebar, describe a match situation in the textarea, for example:
   - "Corner for Team A from the right side; low block by Team B"
   - "Team A attacking with a 4-3-3 formation, Team B defending with a 5-4-1"
   - "Counter-attack situation, Team B has the ball in midfield"

2. Click **Generate** to create the visualization

3. Toggle **Show velocity** to display player movement vectors

### Loading CSV Files

You can also load existing tracking data:

1. Click the **Upload CSV** area in the sidebar
2. Select a CSV file matching the required format
3. The pitch will update with the loaded data

## CSV Data Format

The system uses a strict CSV format for match tracking data:

### Coordinate System
- **Pitch dimensions**: 105m × 68m
- **Origin**: Center of pitch
- **X-axis**: [-52.5, 52.5] meters (left to right for Team A in period 1)
- **Y-axis**: [-34, 34] meters (bottom to top)
- **Orientations**: Degrees [0, 360), where 0° faces +x direction
- **Velocities**: m/s
- **Frame rate**: 25 Hz (future-proof for multi-frame tracking)

### CSV Structure

The CSV contains one header row and one or more data rows. Each row represents a single frame/snapshot.

**Column order** (must be exact):
```
match_id,period,frame,timestamp_s,frame_rate,
ball_x,ball_y,ball_z,ball_speed,
tA_1_x,tA_1_y,tA_1_vx,tA_1_vy,tA_1_o,
tA_2_x,tA_2_y,tA_2_vx,tA_2_vy,tA_2_o,
... (continue for all 11 Team A players)
tB_1_x,tB_1_y,tB_1_vx,tB_1_vy,tB_1_o,
tB_2_x,tB_2_y,tB_2_vx,tB_2_vy,tB_2_o,
... (continue for all 11 Team B players)
team_in_possession
```

**Field descriptions**:
- `match_id`: Unique identifier for the match
- `period`: Match period (1 or 2)
- `frame`: Frame number
- `timestamp_s`: Timestamp in seconds
- `frame_rate`: Tracking frequency (25 Hz)
- `ball_x/y/z`: Ball position (z is height)
- `ball_speed`: Ball speed in m/s
- `tA_N_x/y`: Team A player N position
- `tA_N_vx/vy`: Team A player N velocity
- `tA_N_o`: Team A player N orientation
- `tB_N_*`: Same for Team B players
- `team_in_possession`: "A", "B", or "Unknown"

### Example CSV

```csv
match_id,period,frame,timestamp_s,frame_rate,ball_x,ball_y,ball_z,ball_speed,tA_1_x,tA_1_y,tA_1_vx,tA_1_vy,tA_1_o,...,team_in_possession
demo123,1,1,12.16,25,-7.2,30.5,0,19.3,-45,0,0,0,90,-35,-10,0,0,90,...,B
```

## API Reference

### POST /api/generate

Generate a match situation from a natural language description.

**Request**:
```json
{
  "prompt": "Corner for Team A from the right side; low block by Team B"
}
```

**Response**:
```json
{
  "csv": "match_id,period,frame,...\ndemo123,1,1,..."
}
```

**Error responses**:
- `400`: Missing or invalid prompt
- `422`: Generated CSV is invalid
- `500`: Server error

### GET /health

Health check endpoint.

**Response**:
```json
{
  "status": "ok",
  "timestamp": "2025-01-15T12:00:00.000Z"
}
```

## Development Notes

### Future Enhancements

The current implementation generates single-frame snapshots. The CSV format is designed to support:

1. **Multi-frame sequences**: Generate multiple rows for animated sequences
2. **Temporal tracking**: Track player movements over time
3. **Advanced tactics**: More sophisticated formation and movement patterns
4. **Event detection**: Identify passes, shots, tackles, etc.
5. **Statistical analysis**: Calculate metrics from tracking data

### Extending the System

To add domain-specific constraints or tactical rules:

1. Modify [backend/src/services/prompt.ts](backend/src/services/prompt.ts) to include more detailed instructions
2. Add validation rules in [backend/src/routes/generate.ts](backend/src/routes/generate.ts)
3. Enhance the UI in [frontend/src/components/](frontend/src/components/)

## Troubleshooting

### OpenAI API Issues

If you're getting OpenAI errors:
- Check that your API key is valid and has sufficient credits
- Verify the model name is correct (currently set to `gpt-5-thinking`)
- The app will fall back to dummy data generation if the API fails

### CORS Issues

If the frontend can't reach the backend:
- Ensure both servers are running
- Check that the backend is on port 3001
- Verify CORS is enabled in [backend/src/server.ts](backend/src/server.ts)

### CSV Parsing Errors

If CSV uploads fail:
- Ensure the header matches exactly (case-sensitive, order matters)
- Check that all numeric fields contain valid numbers
- Verify positions are within bounds (x: ±52.5, y: ±34)

## License

MIT

## Contributing

Contributions welcome! Please ensure:
- TypeScript types are properly defined
- Code follows the existing style (ESLint + Prettier)
- CSV format compatibility is maintained
