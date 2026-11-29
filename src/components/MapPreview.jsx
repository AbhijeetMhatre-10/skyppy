import { ArrowLeft } from 'lucide-react';

function MapVehicleMarker({ vehicleType, x = 106, y = 174 }) {
  if (!vehicleType) return null;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Subtle drop shadow resting on user's pickup point */}
      <ellipse cx="0" cy="9" rx="16" ry="4.5" fill="#202C3C" fillOpacity="0.18" />

      {vehicleType === 'auto' && (
        <g transform="translate(-21, -16)">
          <path
            d="M7 18 L9 8 C10 5 13 3.5 17 3.5 H31 C33.5 3.5 35.5 5 36.2 7.5 L38 18 Z"
            fill="#202C3C"
          />
          <path d="M12 6.5 H21 V13.5 H10.5 Z" fill="#DDE8F5" />
          <path d="M23.5 6.5 H33 L34.5 13.5 H23.5 Z" fill="#DDE8F5" />
          <path
            d="M4 17.5 C4 14.5 6.5 13 10 13 H35 C37.5 13 39 14.5 39 17.5 V22 C39 23.2 38 24 36.8 24 H6.2 C5 24 4 23.2 4 22 Z"
            fill="#366EB6"
          />
          <rect x="6" y="15.5" width="7" height="3.5" rx="1.2" fill="#75A7E8" />
          <circle cx="11" cy="24.5" r="4.2" fill="#202C3C" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="31.5" cy="24.5" r="4.2" fill="#202C3C" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}

      {vehicleType === 'bike' && (
        <g transform="translate(-19, -18)">
          <circle cx="8" cy="22" r="5" fill="#202C3C" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="30" cy="22" r="5" fill="#202C3C" stroke="#FFFFFF" strokeWidth="1.5" />
          <path
            d="M8 22 L16 13 H25 L30 22 M16 13 L13 8 H10 M25 13 L27 7 H31"
            fill="none"
            stroke="#366EB6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="14" y="10.5" width="9" height="4" rx="2" fill="#202C3C" />
          <circle cx="22" cy="5.5" r="3.2" fill="#366EB6" stroke="#202C3C" strokeWidth="1.2" />
        </g>
      )}

      {vehicleType === 'cab' && (
        <g transform="translate(-22, -16)">
          <path
            d="M7 15 L11.5 7.5 C12.8 5.5 15 4.5 17.8 4.5 H28.5 C31.2 4.5 33.4 5.8 34.8 8 L38.5 15 Z"
            fill="#202C3C"
          />
          <path d="M12.5 8 H20.5 V13.5 H10.5 Z" fill="#DDE8F5" />
          <path d="M22.5 8 H31.5 L34.5 13.5 H22.5 Z" fill="#DDE8F5" />
          <path
            d="M3 16.5 C3 14.5 4.8 13.5 7 13.5 H37.5 C39.8 13.5 41.5 15 41.5 17 V21.5 C41.5 22.8 40.5 23.5 39 23.5 H5 C3.8 23.5 3 22.7 3 21.5 Z"
            fill="#366EB6"
          />
          <rect x="36" y="16" width="4.5" height="2.5" rx="1" fill="#FDE68A" />
          <circle cx="11.5" cy="24" r="4.2" fill="#202C3C" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="33" cy="24" r="4.2" fill="#202C3C" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
}

export default function MapPreview({
  pickup,
  drop,
  onBack,
  showLiveEta = false,
  etaText = '',
  vehicleType = null,
  mode = 'route',
  className = '',
}) {
  const isSearching = mode === 'searching';
  const viewBox = isSearching ? '0 0 420 560' : '0 0 420 320';

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#F7FAFE] select-none ${className}`}
      aria-label="Route map preview"
    >
      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="420" height={isSearching ? 560 : 320} fill="#F7FAFE" />

        {/* City blocks */}
        <g fill="#EDF3FA">
          <rect x="20" y="54" width="72" height="52" rx="14" />
          <rect x="116" y="48" width="92" height="62" rx="14" />
          <rect x="230" y="54" width="88" height="54" rx="14" />

          <rect x="28" y="132" width="62" height="78" rx="14" />
          <rect x="122" y="134" width="84" height="74" rx="14" />
          <rect x="230" y="134" width="88" height="72" rx="14" />

          <rect x="22" y="236" width="68" height="72" rx="14" />
          <rect x="122" y="236" width="78" height="72" rx="14" />

          {isSearching && (
            <>
              <rect x="24" y="330" width="68" height="74" rx="14" />
              <rect x="122" y="332" width="80" height="72" rx="14" />
              <rect x="230" y="330" width="86" height="74" rx="14" />
              <rect x="24" y="426" width="68" height="74" rx="14" />
              <rect x="122" y="426" width="82" height="74" rx="14" />
              <rect x="232" y="426" width="84" height="74" rx="14" />
            </>
          )}
        </g>

        {/* Riverside Park */}
        <rect x="236" y="224" width="76" height="66" rx="16" fill="#DCEAD9" />
        <text
          x="246"
          y="255"
          fill="#5C7563"
          fontSize="10.5"
          fontWeight="500"
          fontFamily="Inter, sans-serif"
        >
          Riverside
        </text>
        <text
          x="246"
          y="268"
          fill="#5C7563"
          fontSize="10.5"
          fontWeight="500"
          fontFamily="Inter, sans-serif"
        >
          park
        </text>

        {/* Right-edge river / waterway */}
        <path
          d={
            isSearching
              ? 'M 398 -10 C 378 72, 376 142, 386 218 C 394 294, 366 420, 336 570 L 430 570 L 430 -10 Z'
              : 'M 398 -10 C 378 52, 376 112, 386 168 C 394 214, 356 268, 326 330 L 430 330 L 430 -10 Z'
          }
          fill="#D6E7F5"
        />
        <path
          d={
            isSearching
              ? 'M 398 -10 C 378 72, 376 142, 386 218 C 394 294, 366 420, 336 570'
              : 'M 398 -10 C 378 52, 376 112, 386 168 C 394 214, 356 268, 326 330'
          }
          fill="none"
          stroke="#B8D4EC"
          strokeWidth="1.5"
        />

        {/* Road outlines */}
        <g stroke="#E3EBF4" strokeLinecap="round" fill="none">
          <path d={`M 106 18 V ${isSearching ? 570 : 330}`} strokeWidth="14" />
          <path d={`M 210 18 V ${isSearching ? 570 : 330}`} strokeWidth="14" />
          <path d="M -10 118 H 286 C 330 118, 368 134, 430 162" strokeWidth="14" />
          <path d="M -10 222 H 288 C 336 222, 376 244, 430 278" strokeWidth="14" />
          <path d="M -10 302 H 294 C 318 302, 336 310, 352 326" strokeWidth="14" />
          <path
            d={isSearching ? 'M 68 570 L 310 38' : 'M 136 330 L 310 38'}
            strokeWidth="17"
          />
          {isSearching && (
            <>
              <path d="M -10 412 H 316 C 350 412, 378 424, 430 448" strokeWidth="14" />
              <path d="M -10 510 H 320" strokeWidth="14" />
            </>
          )}
        </g>

        {/* White road fills */}
        <g stroke="#FFFFFF" strokeLinecap="round" fill="none">
          <path d={`M 106 18 V ${isSearching ? 570 : 330}`} strokeWidth="11" />
          <path d={`M 210 18 V ${isSearching ? 570 : 330}`} strokeWidth="11" />
          <path d="M -10 118 H 286 C 330 118, 368 134, 430 162" strokeWidth="11" />
          <path d="M -10 222 H 288 C 336 222, 376 244, 430 278" strokeWidth="11" />
          <path d="M -10 302 H 294 C 318 302, 336 310, 352 326" strokeWidth="11" />
          <path
            d={isSearching ? 'M 68 570 L 310 38' : 'M 136 330 L 310 38'}
            strokeWidth="14"
          />
          {isSearching && (
            <>
              <path d="M -10 412 H 316 C 350 412, 378 424, 430 448" strokeWidth="11" />
              <path d="M -10 510 H 320" strokeWidth="11" />
            </>
          )}
        </g>

        {/* Map area & street labels */}
        <text
          x="36"
          y="85"
          fill="#7B8FA6"
          fontSize="10"
          fontWeight="500"
          letterSpacing="1.6"
          fontFamily="Inter, sans-serif"
        >
          CENTRAL DISTRICT
        </text>
        <text
          x="133"
          y="222"
          fill="#7B8FA6"
          fontSize="10"
          fontWeight="500"
          fontFamily="Inter, sans-serif"
        >
          Park Avenue
        </text>

        {isSearching ? (
          /* Searching Mode: Concentric Radar Rings + User Pickup + Vehicle */
          <g transform="translate(210, 236)">
            <circle r="118" fill="#366EB6" fillOpacity="0.06" stroke="#75A7E8" strokeOpacity="0.22" strokeWidth="1.5" />
            <circle r="86" fill="#366EB6" fillOpacity="0.09" stroke="#75A7E8" strokeOpacity="0.3" strokeWidth="1.5" />
            <circle r="54" fill="#366EB6" fillOpacity="0.14" stroke="#366EB6" strokeOpacity="0.28" strokeWidth="1.5" />
            <circle r="92" fill="none" stroke="#366EB6" strokeWidth="2" className="animate-radar-ring" />
            <circle r="76" fill="none" stroke="#75A7E8" strokeWidth="2" className="animate-radar-ring-delayed" />

            <circle r="10" fill="#366EB6" fillOpacity="0.18" />
            <circle r="6" fill="#366EB6" stroke="#FFFFFF" strokeWidth="2.5" />
            <MapVehicleMarker vehicleType={vehicleType} x={0} y={-8} />
          </g>
        ) : (
          /* Route Mode: Stepped route + Pickup + Drop + Vehicle at user location */
          <>
            <path
              d="M 106 182 V 128 Q 106 118 116 118 H 200 Q 210 118 210 108 V 94 Q 210 84 220 84 H 300"
              fill="none"
              stroke="#2C62AB"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Pickup Pin Marker */}
            <g transform="translate(106, 182)">
              <circle r="11" fill="#366EB6" fillOpacity="0.14" />
              <circle r="6" fill="#366EB6" stroke="#FFFFFF" strokeWidth="2.5" />
            </g>

            {/* Drop Pin Marker */}
            <g transform="translate(300, 84)">
              <circle r="11" fill="#202C3C" fillOpacity="0.14" />
              <circle r="6" fill="#202C3C" stroke="#FFFFFF" strokeWidth="2.5" />
            </g>

            {/* Vehicle marker standing directly at user's pickup point */}
            <MapVehicleMarker vehicleType={vehicleType} x={106} y={174} />
          </>
        )}
      </svg>

      {/* Top Controls Overlay */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4EAF2]/80 bg-white text-[#202C3C] shadow-md transition-colors hover:bg-[#F4F7FC] active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={2.2} />
        </button>

        {showLiveEta && etaText && (
          <div className="flex items-center gap-2 rounded-full bg-[#202C3C] px-3.5 py-1.5 text-xs font-medium text-white shadow-md">
            <span className="h-2 w-2 rounded-full bg-[#16A36A]" />
            <span>{etaText}</span>
          </div>
        )}
      </div>

      {!isSearching && (
        <>
          {/* Drop Floating Label Pill ("Phoenix Marketcity") */}
          <div className="pointer-events-none absolute right-[13%] top-[16.5%] z-10">
            <div className="rounded-xl border border-[#E4EAF2]/90 bg-white px-3 py-1.5 shadow-[0_6px_16px_rgba(32,44,60,0.10)]">
              <span className="text-[11px] font-semibold text-[#202C3C] whitespace-nowrap">
                {drop}
              </span>
            </div>
          </div>

          {/* Pickup Floating Label Pill ("Current Location") */}
          <div className="pointer-events-none absolute left-[30.5%] top-[56%] z-10">
            <div className="rounded-xl border border-[#E4EAF2]/90 bg-white px-3 py-1.5 shadow-[0_6px_16px_rgba(32,44,60,0.10)]">
              <span className="text-[11px] font-semibold text-[#202C3C] whitespace-nowrap">
                {pickup}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
