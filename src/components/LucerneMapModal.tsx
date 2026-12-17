import React, { useState } from 'react';
import { Check, Columns3, MapPin, Navigation } from 'lucide-react';
import { ROOM_CATEGORIES, type RoomCategory } from '../data/hotelData';
import { formatMoney, type CurrencyCode } from '../utils/bookingEngine';

export function RoomCompareModal({
  currency,
  onSelectRoom,
}: {
  currency: CurrencyCode;
  onSelectRoom: (room: RoomCategory) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="inline-flex items-center gap-2 font-ui text-xs font-extrabold uppercase tracking-[0.18em] text-[#DE527D]">
        <Columns3 className="w-4 h-4" aria-hidden="true" />
        All 5 Categories · Direct Comparison
      </div>
      <h3 className="font-mega uppercase text-3xl sm:text-5xl text-[#111111]">
        Compare Rooms & Suites
      </h3>
      <p className="font-editorial text-base text-black/75 leading-relaxed">
        Every room includes high-speed Wi-Fi, smart streaming TV, individually controlled climate, tea & coffee bar, and keyless digital Self-Check-in.
      </p>

      <div className="overflow-x-auto -mx-2 px-2 pb-2">
        <table className="w-full min-w-[640px] text-left border-collapse">
          <thead>
            <tr className="border-b border-black/15 text-[11px] font-ui font-extrabold uppercase tracking-[0.14em] text-black/55">
              <th className="py-3 pr-4">Category</th>
              <th className="py-3 px-3">Size</th>
              <th className="py-3 px-3">Guests</th>
              <th className="py-3 px-3">Floor & Bed</th>
              <th className="py-3 px-3 text-right">Direct Rate</th>
              <th className="py-3 pl-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10 text-sm">
            {ROOM_CATEGORIES.map((room) => (
              <tr key={room.id} className="hover:bg-[#F6F5F3]/75 transition-colors">
                <td className="py-4 pr-4">
                  <p className="font-ui font-extrabold text-base text-[#111111]">{room.name}</p>
                  <p className="font-ui text-[11px] font-semibold uppercase tracking-wider text-[#DE527D]">
                    {room.tag}
                  </p>
                </td>
                <td className="py-4 px-3 font-ui font-bold tabular-nums whitespace-nowrap">
                  {room.sizeSqm} m²
                </td>
                <td className="py-4 px-3 font-editorial whitespace-nowrap">
                  {room.capacityLabel}
                </td>
                <td className="py-4 px-3">
                  <span className="block font-ui text-xs font-semibold text-[#111111]">
                    {room.floorRange}
                  </span>
                  <span className="block font-editorial text-xs text-black/65">
                    {room.bedConfig}
                  </span>
                </td>
                <td className="py-4 px-3 text-right font-ui font-extrabold text-base tabular-nums whitespace-nowrap">
                  {formatMoney(room.baseRateChf, currency, 0)}
                  <span className="block text-[10px] font-medium text-black/50">/ night</span>
                </td>
                <td className="py-4 pl-3 text-right">
                  <button
                    type="button"
                    onClick={() => onSelectRoom(room)}
                    className="px-4 py-2 rounded-[10px] bg-[#111111] hover:bg-[#DE527D] text-white hover:text-[#111111] font-ui text-[11px] font-extrabold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Reserve
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-2xl bg-[#F6F5F3] p-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-editorial text-black/75">
        <span className="inline-flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-[#DE527D]" aria-hidden="true" />
          Free Lucerne Visitor Card included
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-[#DE527D]" aria-hidden="true" />
          Free cancellation up to 24h prior
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-[#DE527D]" aria-hidden="true" />
          Guaranteed lowest direct price
        </span>
      </div>
    </div>
  );
}

interface MapLandmark {
  id: string;
  label: string;
  walkTime: string;
  x: number;
  y: number;
  detail: string;
  isHotel?: boolean;
}

const LUCERNE_PINS: MapLandmark[] = [
  {
    id: 'hotel6000',
    label: 'Hotel 6000',
    walkTime: 'Start · Tribschenstrasse 7',
    x: 245,
    y: 192,
    detail: 'Your home base in Lucerne’s creative Tribschen quarter—flat sidewalks straight to the lake and Bahnhof.',
    isHotel: true,
  },
  {
    id: 'lake',
    label: 'Lake Lucerne & Ufschötti',
    walkTime: '6 min walk · 450 m',
    x: 410,
    y: 170,
    detail: 'Lakeside swimming lawn, summer beach bar, and sunset views over Mount Pilatus.',
  },
  {
    id: 'station',
    label: 'Bahnhof Luzern & KKL',
    walkTime: '8 min walk · 650 m',
    x: 215,
    y: 102,
    detail: 'Direct Swiss SBB trains to Zurich, Basel & Bern, plus Jean Nouvel’s KKL concert hall and boat piers.',
  },
  {
    id: 'bridge',
    label: 'Chapel Bridge & Old Town',
    walkTime: '11 min walk · 900 m',
    x: 135,
    y: 52,
    detail: 'Lucerne’s 14th-century wooden landmark, Reuss river cafes, and Saturday farmer’s market.',
  },
  {
    id: 'pilatus',
    label: 'Steamer Pier to Mt. Pilatus',
    walkTime: '9 min walk · Pier 1',
    x: 315,
    y: 92,
    detail: 'Board historic paddle steamers for the Golden Round Trip up Mount Pilatus or Mount Rigi.',
  },
];

export function LucerneWalkingMap() {
  const [activeId, setActiveId] = useState<string>('hotel6000');
  const active = LUCERNE_PINS.find((p) => p.id === activeId) ?? LUCERNE_PINS[0];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl overflow-hidden border border-black/10 bg-[#F4F3EF]">
        <svg
          viewBox="0 0 520 260"
          role="img"
          aria-label="Interactive walking map of Lucerne from Hotel 6000 at Tribschenstrasse 7"
          className="w-full h-auto block"
        >
          {/* Soft architectural land & Lake Lucerne basin */}
          <rect width="520" height="260" fill="#F4F3EF" />
          {/* Reuss River & Lake Lucerne */}
          <path
            d="M0 45 Q90 36 165 62 T325 88 Q410 105 520 75 L520 218 Q445 205 390 198 Q330 182 320 120 Q250 112 165 88 Q80 65 0 72 Z"
            fill="#9BD0EC"
          />
          {/* Subtle architectural city street grid */}
          <g stroke="#DDD8CE" strokeWidth="1.5" fill="none">
            <path d="M55 95 L285 245" />
            <path d="M120 82 L345 245" />
            <path d="M180 120 L385 170" />
            <path d="M90 185 L310 135" />
            <path d="M150 230 L350 175" />
          </g>
          {/* Highlighted route from Hotel 6000 to selected landmark */}
          {!active.isHotel && (
            <line
              x1={245}
              y1={192}
              x2={active.x}
              y2={active.y}
              stroke="#DE527D"
              strokeWidth="2.5"
              strokeDasharray="5 5"
            />
          )}

          {/* Water label */}
          <text
            x="422"
            y="132"
            fill="#275B78"
            fontSize="10"
            fontWeight="700"
            letterSpacing="0.16em"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            LAKE LUCERNE
          </text>

          {/* Interactive SVG Landmark Markers */}
          {LUCERNE_PINS.map((pin) => {
            const isSelected = pin.id === active.id;
            return (
              <g
                key={pin.id}
                transform={`translate(${pin.x}, ${pin.y})`}
                onClick={() => setActiveId(pin.id)}
                className="cursor-pointer"
              >
                <circle
                  r={isSelected ? 15 : 10}
                  fill={pin.isHotel ? '#DE527D' : isSelected ? '#111111' : '#FFFFFF'}
                  stroke={pin.isHotel ? '#111111' : '#111111'}
                  strokeWidth={isSelected ? 2.5 : 1.8}
                />
                <text
                  textAnchor="middle"
                  dy="4"
                  fontSize="9"
                  fontWeight="800"
                  fill={pin.isHotel ? '#111111' : isSelected ? '#FFFFFF' : '#111111'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {pin.isHotel ? '6K' : '•'}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Accessible Pin Selector Row */}
      <div className="flex flex-wrap gap-2">
        {LUCERNE_PINS.map((pin) => (
          <button
            key={pin.id}
            type="button"
            onClick={() => setActiveId(pin.id)}
            aria-pressed={active.id === pin.id}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] font-ui text-xs font-bold transition-colors cursor-pointer ${
              active.id === pin.id
                ? 'bg-[#111111] text-white'
                : 'bg-[#F6F5F3] text-[#111111]/80 hover:bg-black/10'
            }`}
          >
            <MapPin className="w-3 h-3 text-[#DE527D]" aria-hidden="true" />
            <span>{pin.label}</span>
          </button>
        ))}
      </div>

      {/* Selected Landmark Walking Details */}
      <div className="rounded-2xl border border-black/10 p-4 flex items-start gap-3">
        <Navigation className="w-5 h-5 text-[#DE527D] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <div className="flex flex-wrap items-baseline gap-2">
            <h4 className="font-ui font-extrabold text-sm text-[#111111]">{active.label}</h4>
            <span className="font-ui text-xs font-bold text-[#DE527D] tabular-nums">
              {active.walkTime}
            </span>
          </div>
          <p className="mt-1 font-editorial text-sm text-black/75 leading-relaxed">
            {active.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
