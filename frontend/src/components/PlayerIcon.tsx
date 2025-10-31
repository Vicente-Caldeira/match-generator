import React from 'react';

interface PlayerIconProps {
  x: number;
  y: number;
  shirt: number;
  team: 'A' | 'B';
  vx?: number;
  vy?: number;
  showVelocity?: boolean;
}

const PlayerIcon: React.FC<PlayerIconProps> = ({ x, y, shirt, team, vx = 0, vy = 0, showVelocity = false }) => {
  const radius = 8;
  const fontSize = 10;

  const isTeamA = team === 'A';
  const fill = isTeamA ? '#3b82f6' : '#ffffff';
  const stroke = isTeamA ? '#1e40af' : '#ef4444';
  const textColor = isTeamA ? '#ffffff' : '#1f2937';

  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={radius}
        fill={fill}
        stroke={stroke}
        strokeWidth={2}
        className="transition-all"
      />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={fontSize}
        fontWeight="bold"
        fill={textColor}
        pointerEvents="none"
      >
        {shirt}
      </text>
      {showVelocity && (vx !== 0 || vy !== 0) && (
        <line
          x1={x}
          y1={y}
          x2={x + vx}
          y2={y + vy}
          stroke={stroke}
          strokeWidth={2}
          markerEnd="url(#arrow)"
          opacity={0.7}
        />
      )}
    </g>
  );
};

export default PlayerIcon;
