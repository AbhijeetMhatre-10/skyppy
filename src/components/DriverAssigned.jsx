import { useEffect, useState } from 'react';
import { Phone, Star, User } from 'lucide-react';
import MapPreview from './MapPreview';

function DriverAvatar({ name }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-13 w-13 rounded-full border-2 border-white bg-[#E6EFFA] shadow-sm"
      role="img"
      aria-label={`${name} avatar`}
    >
      <circle cx="24" cy="24" r="24" fill="#DCE8F8" />
      {/* Shoulders / Collar Shirt */}
      <path d="M9 46 C10 35, 16 31, 24 31 C32 31, 38 35, 39 46 Z" fill="#5D8AC4" />
      <path d="M19 31 L24 37 L29 31 Z" fill="#FFFFFF" opacity="0.85" />
      {/* Neck & Face */}
      <rect x="20.5" y="25.5" width="7" height="7" rx="3" fill="#D9A37E" />
      <ellipse cx="24" cy="20" rx="7.8" ry="9" fill="#E3AF8C" />
      {/* Hair */}
      <path
        d="M16 19 C16 13, 19.5 10, 24.5 10 C29.5 10, 32 13.5, 32 18.5 C30 15.5, 27 14.5, 23 15 C19.5 15.3, 17.5 16.5, 16 19 Z"
        fill="#2C3440"
      />
      {/* Facial details */}
      <circle cx="21" cy="19.5" r="1" fill="#202C3C" />
      <circle cx="27" cy="19.5" r="1" fill="#202C3C" />
      <path d="M21.5 23.5 Q24 25.2 26.5 23.5" fill="none" stroke="#9D6646" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export default function DriverAssigned({
  trip,
  driver,
  selectedVehicle,
  riders,
  onRequestCancel,
}) {
  const [showCallToast, setShowCallToast] = useState(false);

  useEffect(() => {
    if (!showCallToast) return undefined;
    const timer = setTimeout(() => setShowCallToast(false), 2600);
    return () => clearTimeout(timer);
  }, [showCallToast]);

  const telHref = `tel:${driver.phone.replace(/\s+/g, '')}`;

  const handleCallClick = () => {
    setShowCallToast(true);
  };

  return (
    <div className="relative flex flex-1 flex-col bg-white">
      {/* Call Toast */}
      {showCallToast && (
        <div
          role="status"
          aria-live="polite"
          className="absolute left-1/2 top-16 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#202C3C] px-4 py-2 text-xs font-medium text-white shadow-lg"
        >
          <Phone className="h-3.5 w-3.5 text-[#16A36A]" />
          <span className="whitespace-nowrap">Calling {driver.name}...</span>
        </div>
      )}

      {/* Top Map (~42% height) */}
      <MapPreview
        pickup={trip.pickup}
        drop={trip.drop}
        onBack={onRequestCancel}
        showLiveEta
        etaText={`Arriving in ${driver.eta}`}
        vehicleType={selectedVehicle.id}
        className="h-[42vh] min-h-[268px] shrink-0 sm:h-[354px]"
      />

      {/* Bottom Sheet (~58% height) */}
      <section
        aria-label="Driver details"
        className="relative z-10 -mt-5 flex flex-1 flex-col justify-between rounded-t-3xl border-t border-[#E4EAF2] bg-white px-5 pb-6 pt-3 shadow-[0_-8px_24px_rgba(32,44,60,0.06)]"
      >
        <div>
          {/* Drag Handle */}
          <div className="mx-auto mb-3.5 h-1 w-10 rounded-full bg-[#E4EAF2]" />

          {/* Header Row matching Frame 4 */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <h1 className="font-display text-[18px] font-semibold tracking-tight text-[#202C3C]">
              Driver is on the way
            </h1>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#16A36A]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16A36A] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#16A36A]" />
              </span>
              ETA: {driver.eta}
            </span>
          </div>

          {/* Driver & Vehicle Card */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E4EAF2] bg-[#F4F7FC] p-4">
            {/* Left: Driver Portrait + Rating Pill */}
            <div className="flex shrink-0 flex-col items-center">
              <DriverAvatar name={driver.name} />
              <span className="-mt-2 inline-flex items-center gap-0.5 rounded-full border border-[#E4EAF2] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#202C3C] shadow-xs">
                <span>{driver.rating}</span>
                <Star className="h-2.5 w-2.5 fill-[#F59E0B] text-[#F59E0B]" />
              </span>
            </div>

            {/* Middle: Driver Name + Vehicle Name */}
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[16px] font-semibold text-[#202C3C]">
                {driver.name}
              </p>
              <p className="mt-0.5 truncate text-[13px] text-[#64748B]">
                {selectedVehicle.name}
              </p>
            </div>

            {/* Right: Indian Number Plate Badge */}
            <div className="shrink-0 rounded-lg border border-[#E4EAF2] bg-white px-2.5 py-1.5 text-center shadow-xs">
              <span className="block font-mono text-[12px] font-bold tracking-wider text-[#202C3C]">
                {driver.vehicleNumber}
              </span>
            </div>
          </div>

          {/* Trip Info Card */}
          <div className="mt-4 rounded-2xl border border-[#E4EAF2] bg-white p-3.5">
            <p className="truncate text-[13px] font-medium text-[#202C3C]">
              {trip.pickup} → {trip.drop}
            </p>

            <div className="mt-2 flex items-center gap-2.5 text-[12px] text-[#64748B]">
              <span>{trip.distance}</span>
              <span>·</span>
              <span className="font-display font-bold text-[#202C3C]">
                ₹{selectedVehicle.fare}
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <User className="h-3.5 w-3.5 text-[#366EB6]" strokeWidth={2.1} />
                {riders} {riders === 1 ? 'rider' : 'riders'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <a
            href={telHref}
            onClick={handleCallClick}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#366EB6] px-4 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#2D5F9D]"
          >
            <Phone className="h-4 w-4" strokeWidth={2.2} />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={onRequestCancel}
            className="flex cursor-pointer items-center justify-center rounded-xl border border-[#DC4545] bg-white px-4 py-3.5 text-[14px] font-semibold text-[#DC4545] transition-colors hover:bg-[#FEF2F2]"
          >
            <span>Cancel</span>
          </button>
        </div>
      </section>
    </div>
  );
}
