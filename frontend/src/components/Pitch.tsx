import React from 'react';
import type { Snapshot } from '../lib/schema';
import { metersToSVG, scaleVelocity, SVG_WIDTH, SVG_HEIGHT } from '../lib/draw';
import { parseTeamData } from '../lib/csv';
import PlayerIcon from './PlayerIcon';

interface PitchProps {
  snapshot: Snapshot | null;
  showVelocity: boolean;
}

const Pitch: React.FC<PitchProps> = ({ snapshot, showVelocity }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-6xl">
        {snapshot && (
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-blue-900"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Team A</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-white border-2 border-red-500"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Team B</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Ball</span>
              </div>
            </div>
            <div className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium">
              Possession: {snapshot.team_in_possession}
            </div>
          </div>
        )}

        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="w-full h-auto border-2 border-gray-300 dark:border-gray-700 rounded-lg shadow-lg bg-green-600"
        >
          <defs>
            <marker
              id="arrow"
              markerWidth="10"
              markerHeight="10"
              refX="8"
              refY="3"
              orient="auto"
              markerUnits="strokeWidth"
            >
              <path d="M0,0 L0,6 L9,3 z" fill="#1e40af" />
            </marker>
          </defs>

          {/* Pitch markings */}
          <g stroke="white" strokeWidth="2" fill="none">
            {/* Outer boundary */}
            <rect x="0" y="0" width={SVG_WIDTH} height={SVG_HEIGHT} />

            {/* Center line */}
            <line x1={SVG_WIDTH / 2} y1="0" x2={SVG_WIDTH / 2} y2={SVG_HEIGHT} />

            {/* Center circle */}
            <circle cx={SVG_WIDTH / 2} cy={SVG_HEIGHT / 2} r="91.5" />
            <circle cx={SVG_WIDTH / 2} cy={SVG_HEIGHT / 2} r="3" fill="white" />

            {/* Penalty areas */}
            <rect x="0" y={(SVG_HEIGHT - 403) / 2} width="165" height="403" />
            <rect x={SVG_WIDTH - 165} y={(SVG_HEIGHT - 403) / 2} width="165" height="403" />

            {/* Goal areas */}
            <rect x="0" y={(SVG_HEIGHT - 183) / 2} width="55" height="183" />
            <rect x={SVG_WIDTH - 55} y={(SVG_HEIGHT - 183) / 2} width="55" height="183" />

            {/* Penalty spots */}
            <circle cx="110" cy={SVG_HEIGHT / 2} r="3" fill="white" />
            <circle cx={SVG_WIDTH - 110} cy={SVG_HEIGHT / 2} r="3" fill="white" />

            {/* Penalty arcs */}
            <path
              d={`M 165 ${SVG_HEIGHT / 2 - 91.5} A 91.5 91.5 0 0 1 165 ${SVG_HEIGHT / 2 + 91.5}`}
            />
            <path
              d={`M ${SVG_WIDTH - 165} ${SVG_HEIGHT / 2 - 91.5} A 91.5 91.5 0 0 0 ${SVG_WIDTH - 165} ${SVG_HEIGHT / 2 + 91.5}`}
            />

            {/* Corner arcs */}
            <path d="M 0 10 A 10 10 0 0 1 10 0" />
            <path d={`M ${SVG_WIDTH - 10} 0 A 10 10 0 0 1 ${SVG_WIDTH} 10`} />
            <path d={`M 0 ${SVG_HEIGHT - 10} A 10 10 0 0 0 10 ${SVG_HEIGHT}`} />
            <path d={`M ${SVG_WIDTH - 10} ${SVG_HEIGHT} A 10 10 0 0 0 ${SVG_WIDTH} ${SVG_HEIGHT - 10}`} />
          </g>

          {/* Render snapshot if available */}
          {snapshot && (
            <g>
              {/* Ball */}
              {(() => {
                const ballSVG = metersToSVG(snapshot.ball.x, snapshot.ball.y);
                return (
                  <g>
                    <circle
                      cx={ballSVG.x}
                      cy={ballSVG.y}
                      r="6"
                      fill="#f97316"
                      stroke="#c2410c"
                      strokeWidth="2"
                    />
                  </g>
                );
              })()}

              {/* Team A players */}
              {parseTeamData(snapshot.teamA).map((player) => {
                const pos = metersToSVG(player.x, player.y);
                const vel = scaleVelocity(player.vx, player.vy);
                return (
                  <PlayerIcon
                    key={`A-${player.shirt}`}
                    x={pos.x}
                    y={pos.y}
                    shirt={player.shirt}
                    team="A"
                    vx={vel.vx}
                    vy={vel.vy}
                    showVelocity={showVelocity}
                  />
                );
              })}

              {/* Team B players */}
              {parseTeamData(snapshot.teamB).map((player) => {
                const pos = metersToSVG(player.x, player.y);
                const vel = scaleVelocity(player.vx, player.vy);
                return (
                  <PlayerIcon
                    key={`B-${player.shirt}`}
                    x={pos.x}
                    y={pos.y}
                    shirt={player.shirt}
                    team="B"
                    vx={vel.vx}
                    vy={vel.vy}
                    showVelocity={showVelocity}
                  />
                );
              })}
            </g>
          )}
        </svg>

        {snapshot && (
          <div className="mt-4 text-xs text-gray-600 dark:text-gray-400 text-center">
            Frame {snapshot.frame} | Period {snapshot.period} | {snapshot.timestamp_s.toFixed(2)}s @ {snapshot.frame_rate}Hz
          </div>
        )}
      </div>
    </div>
  );
};

export default Pitch;
