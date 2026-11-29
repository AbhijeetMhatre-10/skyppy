import { Check, Clock, CreditCard, MapPin, Minus, Plus, User } from 'lucide-react';
import MapPreview from './MapPreview';

function VehicleIllustration({ id, disabled }) {
  const accent = disabled ? '#94A3B8' : '#366EB6';
  const secondary = disabled ? '#CBD5E1' : '#75A7E8';
  const dark = disabled ? '#64748B' : '#202C3C';

  if (id === 'bike') {
    return (
      <svg viewBox="0 0 56 44" className="h-10 w-12 shrink-0" aria-hidden="true">
        <circle cx="14" cy="30" r="7.5" fill="none" stroke={dark} strokeWidth="2.5" />
        <circle cx="14" cy="30" r="2" fill={accent} />
        <circle cx="42" cy="30" r="7.5" fill="none" stroke={dark} strokeWidth="2.5" />
        <circle cx="42" cy="30" r="2" fill={accent} />
        <path
          d="M14 30 L24 19 L34 19 L42 30 M24 19 L21 13 H16 M34 19 L37 12 H41"
          fill="none"
          stroke={accent}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M22 18 H32" stroke={secondary} strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'auto') {
    return (
      <svg viewBox="0 0 56 44" className="h-10 w-12 shrink-0" aria-hidden="true">
        <path
          d="M11 29 V17 C11 11.5 15.5 8 21 8 H35 C40 8 44 12 45 18 L47 29 Z"
          fill={secondary}
          fillOpacity="0.28"
          stroke={dark}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M14 20 H44" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        <rect x="17" y="11.5" width="10" height="7" rx="2" fill="#FFFFFF" stroke={dark} strokeWidth="1.6" />
        <rect x="30" y="11.5" width="10" height="7" rx="2" fill="#FFFFFF" stroke={dark} strokeWidth="1.6" />
        <circle cx="16" cy="32" r="5.2" fill="#FFFFFF" stroke={dark} strokeWidth="2.4" />
        <circle cx="40" cy="32" r="5.2" fill="#FFFFFF" stroke={dark} strokeWidth="2.4" />
        <circle cx="16" cy="32" r="1.8" fill={accent} />
        <circle cx="40" cy="32" r="1.8" fill={accent} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 56 44" className="h-10 w-12 shrink-0" aria-hidden="true">
      <path
        d="M8 28 L11 19 C12.5 14.5 16 12 21 12 H35 C40 12 43.5 14.5 45 19 L48 28 V31 H8 V28 Z"
        fill={secondary}
        fillOpacity="0.28"
        stroke={dark}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M15 19 L17.8 14.5 H38.2 L41 19 Z"
        fill="#FFFFFF"
        stroke={dark}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M12 24 H44" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="16" cy="32" r="5" fill="#FFFFFF" stroke={dark} strokeWidth="2.4" />
      <circle cx="40" cy="32" r="5" fill="#FFFFFF" stroke={dark} strokeWidth="2.4" />
      <circle cx="16" cy="32" r="1.7" fill={accent} />
      <circle cx="40" cy="32" r="1.7" fill={accent} />
    </svg>
  );
}

export default function VehicleChoice({
  trip,
  vehicles,
  riders,
  onRidersChange,
  selectedVehicleId,
  onSelectVehicle,
  onBookRide,
}) {
  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId) || null;
  const shortVehicleName = selectedVehicle
    ? selectedVehicle.name.replace(/^Skyppy\s+/i, '')
    : '';

  const handleBackClick = () => {
    if (selectedVehicleId) {
      onSelectVehicle(null);
    }
  };

  return (
    <div className="flex flex-1 flex-col bg-white">
      {/* Top Map (~39% height) */}
      <MapPreview
        pickup={trip.pickup}
        drop={trip.drop}
        onBack={handleBackClick}
        vehicleType={selectedVehicleId}
        className="h-[38vh] min-h-[248px] shrink-0 sm:h-[328px]"
      />

      {/* Bottom Sheet (~61% height) */}
      <section
        aria-label="Vehicle selection"
        className="relative z-10 -mt-5 flex flex-1 flex-col justify-between rounded-t-3xl border-t border-[#E4EAF2] bg-white px-5 pb-6 pt-3 shadow-[0_-8px_24px_rgba(32,44,60,0.06)]"
      >
        <div>
          {/* Drag Handle */}
          <div className="mx-auto mb-3.5 h-1 w-10 rounded-full bg-[#E4EAF2]" />

          {/* Header Row */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <h1 className="font-display text-[18px] font-semibold tracking-tight text-[#202C3C]">
              Choose a ride
            </h1>

            {/* Compact Passenger Stepper matching Figma: [ -  👤 1  + ] */}
            <div
              className="flex items-center gap-2 rounded-full border border-[#E4EAF2] bg-[#F4F7FC] px-2 py-1"
              role="group"
              aria-label="Number of riders"
            >
              <button
                type="button"
                onClick={() => onRidersChange(Math.max(1, riders - 1))}
                disabled={riders <= 1}
                aria-label="Decrease riders"
                className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
                  riders <= 1
                    ? 'cursor-not-allowed text-[#94A3B8]'
                    : 'cursor-pointer bg-white text-[#202C3C] shadow-xs hover:bg-[#E4EAF2]'
                }`}
              >
                <Minus className="h-3.5 w-3.5" strokeWidth={2.4} />
              </button>

              <span className="inline-flex items-center gap-1 px-0.5 text-[13px] font-semibold text-[#202C3C]">
                <User className="h-3.5 w-3.5 text-[#366EB6]" strokeWidth={2.2} />
                <span aria-live="polite">{riders}</span>
              </span>

              <button
                type="button"
                onClick={() => onRidersChange(Math.min(4, riders + 1))}
                disabled={riders >= 4}
                aria-label="Increase riders"
                className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
                  riders >= 4
                    ? 'cursor-not-allowed text-[#94A3B8]'
                    : 'cursor-pointer bg-white text-[#202C3C] shadow-xs hover:bg-[#E4EAF2]'
                }`}
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={2.4} />
              </button>
            </div>
          </div>

          {/* Vehicle Cards List */}
          <div className="space-y-3" role="radiogroup" aria-label="Available vehicles">
            {vehicles.map((vehicle) => {
              const isUnavailable = riders > vehicle.maxSeats;
              const isSelected = !isUnavailable && selectedVehicleId === vehicle.id;
              const maxSeatsLabel = `Max ${vehicle.maxSeats} ${
                vehicle.maxSeats === 1 ? 'seat' : 'seats'
              }`;

              return (
                <button
                  key={vehicle.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isUnavailable}
                  onClick={() => {
                    if (!isUnavailable) {
                      onSelectVehicle(vehicle.id);
                    }
                  }}
                  className={`relative flex w-full items-center gap-3.5 rounded-2xl px-3.5 py-3 text-left transition-all ${
                    isUnavailable
                      ? 'cursor-not-allowed border border-[#E4EAF2] bg-white opacity-45'
                      : isSelected
                      ? 'cursor-pointer border-2 border-[#366EB6] bg-[#F4F7FC] shadow-xs'
                      : 'cursor-pointer border border-[#E4EAF2] bg-white hover:border-[#75A7E8]'
                  }`}
                >
                  {/* Left: Vehicle Illustration */}
                  <div
                    className={`flex h-12 w-13 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isSelected ? 'bg-[#E5EEF9]' : 'bg-[#F4F7FC]'
                    }`}
                  >
                    <VehicleIllustration id={vehicle.id} disabled={isUnavailable} />
                  </div>

                  {/* Middle: Name, Seats, ETA, Features */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-display text-[15px] font-semibold text-[#202C3C]">
                        {vehicle.name}
                      </span>
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-[#F4F7FC] px-1.5 py-0.5 text-[11px] font-medium text-[#64748B] border border-[#E4EAF2]">
                        <User className="h-3 w-3" strokeWidth={2.2} />
                        {vehicle.maxSeats}
                      </span>
                      {isUnavailable && (
                        <span className="rounded-full bg-[#F4F7FC] px-2 py-0.5 text-[10px] font-semibold text-[#64748B] border border-[#E4EAF2]">
                          {maxSeatsLabel}
                        </span>
                      )}
                    </div>

                    <div className="mt-0.5 text-[12px]">
                      <span className="font-medium text-[#366EB6]">{vehicle.eta}</span>
                    </div>

                    <p className="mt-0.5 truncate text-[12px] text-[#64748B]">
                      {vehicle.features}
                    </p>
                  </div>

                  {/* Right: Fare & Selected Check */}
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="font-display text-[16px] font-bold text-[#202C3C]">
                      ₹{vehicle.fare}
                    </span>
                    {isSelected && (
                      <span
                        className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#366EB6] text-white"
                        aria-hidden="true"
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Trip Summary & CTA */}
        <div className="mt-4">
          <div className="flex items-center justify-between border-t border-[#E4EAF2] py-3">
            <div className="flex items-center gap-2.5 text-[12px] font-medium text-[#64748B]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#94A3B8]" strokeWidth={2} />
                {trip.distance}
              </span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#94A3B8]" strokeWidth={2} />
                {trip.duration}
              </span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="inline-flex items-center gap-1">
                <CreditCard className="h-3.5 w-3.5 text-[#94A3B8]" strokeWidth={2} />
                {trip.paymentMethod}
              </span>
            </div>
            {selectedVehicle && (
              <span className="font-display text-[13px] font-bold text-[#202C3C]">
                ₹{selectedVehicle.fare}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!selectedVehicle}
            onClick={onBookRide}
            className={`w-full rounded-xl px-5 py-3.5 text-[15px] font-semibold transition-colors ${
              selectedVehicle
                ? 'cursor-pointer bg-[#366EB6] text-white shadow-sm hover:bg-[#2D5F9D]'
                : 'cursor-not-allowed bg-[#E2E8F0] text-[#94A3B8]'
            }`}
          >
            {selectedVehicle
              ? `Book ${shortVehicleName} · ₹${selectedVehicle.fare}`
              : 'Select a Ride'}
          </button>
        </div>
      </section>
    </div>
  );
}
