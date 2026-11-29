import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

type LabMode = 'parabola' | 'matter';

export function HeroConceptLab() {
  const [mode, setMode] = useState<LabMode>('parabola');
  const [coeffA, setCoeffA] = useState<number>(1);
  const [offsetC, setOffsetC] = useState<number>(0);
  const [tempC, setTempC] = useState<number>(22);

  const mapX = (x: number) => 150 + x * 30;
  const mapY = (y: number) => 110 - y * 14;

  const parabolaPoints: string[] = [];
  for (let i = -40; i <= 40; i++) {
    const x = i / 10;
    const y = coeffA * x * x + offsetC;
    if (y >= -7 && y <= 7) {
      parabolaPoints.push(`${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`);
    }
  }

  const phaseInfo =
    tempC < 0
      ? {
          state: 'Solid · Ice',
          detail: 'Molecules vibrate in a fixed hexagonal lattice.',
        }
      : tempC < 100
      ? {
          state: 'Liquid · Water',
          detail: 'Molecules slide freely while staying closely bonded.',
        }
      : {
          state: 'Gas · Steam',
          detail: 'High thermal energy breaks bonds; molecules disperse.',
        };

  const particles =
    tempC < 0
      ? [
          { x: 90, y: 70 },
          { x: 130, y: 70 },
          { x: 170, y: 70 },
          { x: 210, y: 70 },
          { x: 90, y: 110 },
          { x: 130, y: 110 },
          { x: 170, y: 110 },
          { x: 210, y: 110 },
          { x: 90, y: 150 },
          { x: 130, y: 150 },
          { x: 170, y: 150 },
          { x: 210, y: 150 },
        ]
      : tempC < 100
      ? [
          { x: 75, y: 122 },
          { x: 112, y: 114 },
          { x: 148, y: 126 },
          { x: 185, y: 118 },
          { x: 222, y: 124 },
          { x: 92, y: 150 },
          { x: 130, y: 146 },
          { x: 168, y: 154 },
          { x: 205, y: 148 },
          { x: 110, y: 174 },
          { x: 155, y: 176 },
          { x: 196, y: 172 },
        ]
      : [
          { x: 54, y: 44 },
          { x: 126, y: 36 },
          { x: 208, y: 50 },
          { x: 256, y: 74 },
          { x: 76, y: 92 },
          { x: 156, y: 84 },
          { x: 226, y: 114 },
          { x: 48, y: 142 },
          { x: 118, y: 138 },
          { x: 184, y: 156 },
          { x: 250, y: 168 },
          { x: 92, y: 178 },
        ];

  const handleReset = () => {
    if (mode === 'parabola') {
      setCoeffA(1);
      setOffsetC(0);
    } else {
      setTempC(22);
    }
  };

  return (
    <div className="h-full rounded-2xl bg-white dark:bg-[#162652] border border-slate-200 dark:border-white/15 shadow-sm p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors">
      {/* Top Toolbar: Mode Switch + Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Interactive concept lab"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0b1530]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'parabola'}
            onClick={() => setMode('parabola')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'parabola'
                ? 'bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#101d40]'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Quadratic Curve
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'matter'}
            onClick={() => setMode('matter')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'matter'
                ? 'bg-teal-600 text-white dark:bg-[#65e6c4] dark:text-[#101d40]'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            States of Water
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-md hover:bg-slate-100 dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Interactive SVG Stage (deep graph canvas reads crisply in both light & dark modes) */}
      <div className="rounded-xl bg-[#0b1530] border border-slate-200 dark:border-white/10 p-3">
        {mode === 'parabola' ? (
          <svg
            viewBox="0 0 300 220"
            className="w-full h-52 sm:h-56"
            role="img"
            aria-label={`Interactive graph of y equals ${coeffA}x squared plus ${offsetC}`}
          >
            <g stroke="#1e3268" strokeWidth="1">
              {[-3, -2, -1, 0, 1, 2, 3].map((gx) => (
                <line key={`gx-${gx}`} x1={mapX(gx)} y1="20" x2={mapX(gx)} y2="200" />
              ))}
              {[-4, -2, 0, 2, 4].map((gy) => (
                <line key={`gy-${gy}`} x1="24" y1={mapY(gy)} x2="276" y2={mapY(gy)} />
              ))}
            </g>

            <line x1="24" y1={mapY(0)} x2="276" y2={mapY(0)} stroke="#64748b" strokeWidth="1.5" />
            <line x1={mapX(0)} y1="20" x2={mapX(0)} y2="200" stroke="#64748b" strokeWidth="1.5" />

            {parabolaPoints.length > 1 && (
              <polyline
                fill="none"
                stroke="#65e6c4"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={parabolaPoints.join(' ')}
              />
            )}

            {offsetC >= -6 && offsetC <= 6 && (
              <circle
                cx={mapX(0)}
                cy={mapY(offsetC)}
                r="5"
                fill="#ffffff"
                stroke="#0d9488"
                strokeWidth="2.5"
              />
            )}

            <text
              x="30"
              y="32"
              fill="#e2e8f0"
              fontSize="12"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
            >
              {`y = ${coeffA.toFixed(1)}x² ${offsetC >= 0 ? '+' : '−'} ${Math.abs(offsetC).toFixed(1)}`}
            </text>
            <text
              x="270"
              y="32"
              textAnchor="end"
              fill="#65e6c4"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {`Vertex (0, ${offsetC.toFixed(1)})`}
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 300 220"
            className="w-full h-52 sm:h-56"
            role="img"
            aria-label={`Water molecules simulation at ${tempC} degrees Celsius: ${phaseInfo.state}`}
          >
            <rect
              x="24"
              y="22"
              width="252"
              height="174"
              rx="10"
              fill="#101d40"
              stroke="#334155"
              strokeWidth="1.5"
            />
            {tempC >= 0 && tempC < 100 && (
              <rect x="25" y="102" width="250" height="93" rx="8" fill="#0d9488" fillOpacity="0.14" />
            )}

            {particles.map((pt, idx) => (
              <g key={idx} transform={`translate(${pt.x}, ${pt.y})`}>
                {tempC < 0 && idx % 2 === 0 && (
                  <line x1="0" y1="0" x2="40" y2="0" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="1" />
                )}
                <circle cx="0" cy="0" r="7" fill={tempC < 0 ? '#7dd3fc' : tempC < 100 ? '#65e6c4' : '#fcd34d'} />
                <circle cx="-6" cy="5" r="3.5" fill="#ffffff" fillOpacity="0.9" />
                <circle cx="6" cy="5" r="3.5" fill="#ffffff" fillOpacity="0.9" />
              </g>
            ))}

            <text
              x="36"
              y="44"
              fill="#e2e8f0"
              fontSize="12"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
            >
              {`H₂O · ${tempC} °C`}
            </text>
            <text
              x="264"
              y="44"
              textAnchor="end"
              fill="#65e6c4"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
            >
              {phaseInfo.state}
            </text>
          </svg>
        )}
      </div>

      {/* Controls */}
      {mode === 'parabola' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5 text-xs text-slate-700 dark:text-slate-200">
            <span className="flex items-center justify-between font-medium">
              <span>Curvature (a)</span>
              <span className="font-mono tabular-nums text-teal-700 dark:text-[#65e6c4] font-bold">
                {coeffA.toFixed(1)}
              </span>
            </span>
            <input
              type="range"
              min="-2"
              max="2"
              step="0.5"
              value={coeffA}
              onChange={(e) => setCoeffA(parseFloat(e.target.value))}
              className="w-full accent-teal-600 dark:accent-[#65e6c4] cursor-pointer"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs text-slate-700 dark:text-slate-200">
            <span className="flex items-center justify-between font-medium">
              <span>Vertical Shift (c)</span>
              <span className="font-mono tabular-nums text-teal-700 dark:text-[#65e6c4] font-bold">
                {offsetC.toFixed(1)}
              </span>
            </span>
            <input
              type="range"
              min="-4"
              max="4"
              step="0.5"
              value={offsetC}
              onChange={(e) => setOffsetC(parseFloat(e.target.value))}
              className="w-full accent-teal-600 dark:accent-[#65e6c4] cursor-pointer"
            />
          </label>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <label className="flex flex-col gap-1.5 text-xs text-slate-700 dark:text-slate-200">
            <span className="flex items-center justify-between font-medium">
              <span>Temperature (°C)</span>
              <span className="font-mono tabular-nums text-teal-700 dark:text-[#65e6c4] font-bold">
                {tempC} °C — {phaseInfo.state}
              </span>
            </span>
            <input
              type="range"
              min="-20"
              max="120"
              step="5"
              value={tempC}
              onChange={(e) => setTempC(parseInt(e.target.value, 10))}
              className="w-full accent-teal-600 dark:accent-[#65e6c4] cursor-pointer"
            />
          </label>
          <p className="text-xs text-slate-600 dark:text-slate-300">{phaseInfo.detail}</p>
        </div>
      )}
    </div>
  );
}
