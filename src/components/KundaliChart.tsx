import React from 'react';

interface HouseData {
  house: number;
  sign: number;
  planets: string[];
}

interface Props {
  data: HouseData[];
}

export function KundaliChart({ data }: Props) {
  // Center coordinates for each house to place the text (planets and sign numbers)
  const housePositions = [
    { house: 1, x: 200, y: 100 },
    { house: 2, x: 100, y: 50 },
    { house: 3, x: 50, y: 100 },
    { house: 4, x: 100, y: 200 },
    { house: 5, x: 50, y: 300 },
    { house: 6, x: 100, y: 350 },
    { house: 7, x: 200, y: 300 },
    { house: 8, x: 300, y: 350 },
    { house: 9, x: 350, y: 300 },
    { house: 10, x: 300, y: 200 },
    { house: 11, x: 350, y: 100 },
    { house: 12, x: 300, y: 50 },
  ];

  return (
    <div className="flex flex-col items-center justify-center my-8">
      <h3 className="text-2xl font-serif text-orange-900 mb-6 text-center font-bold">लग्न कुंडली (Lagna Kundali)</h3>
      <div className="relative w-full max-w-[400px] aspect-square bg-[#fff8f1] rounded-lg shadow-sm border border-orange-200 overflow-hidden">
        <svg viewBox="0 0 400 400" className="w-full h-full text-orange-900">
          {/* Main outer square */}
          <rect x="2" y="2" width="396" height="396" fill="none" stroke="currentColor" strokeWidth="2" />
          
          {/* Diagonals */}
          <line x1="2" y1="2" x2="398" y2="398" stroke="currentColor" strokeWidth="2" />
          <line x1="398" y1="2" x2="2" y2="398" stroke="currentColor" strokeWidth="2" />
          
          {/* Inner diamond */}
          <polygon points="200,2 398,200 200,398 2,200" fill="none" stroke="currentColor" strokeWidth="2" />

          {/* House Data */}
          {housePositions.map((pos) => {
            const houseData = data.find((d) => d.house === pos.house);
            if (!houseData) return null;

            return (
              <g key={pos.house} transform={`translate(${pos.x}, ${pos.y})`}>
                {/* Zodiac Sign Number */}
                <text 
                  x="0" 
                  y={houseData.planets.length > 0 ? -15 : 0} 
                  textAnchor="middle" 
                  dominantBaseline="middle"
                  className="font-bold text-[#c2410c] opacity-60 text-sm"
                >
                  {houseData.sign}
                </text>
                
                {/* Planets */}
                {houseData.planets.map((planet, idx) => (
                  <text
                    key={idx}
                    x="0"
                    y={houseData.planets.length > 0 ? (idx * 14) : 0}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="font-medium text-orange-900 text-[11px]"
                  >
                    {planet}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
