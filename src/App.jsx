import { useEffect, useRef, useState } from 'react';
import { MapPin, NavigationOff } from 'lucide-react';
import rideData from './data/rideData.json';
import MapPreview from './components/MapPreview';
import VehicleChoice from './components/VehicleChoice';
import DriverAssigned from './components/DriverAssigned';
import ConfirmCancelModal from './components/ConfirmCancelModal';

function pickRandomDriver(previousDriverName) {
  const pool = rideData.drivers?.length ? rideData.drivers : [rideData.driver];
  const candidates =
    pool.length > 1 && previousDriverName
      ? pool.filter((d) => d.name !== previousDriverName)
      : pool;
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  const randomEtaMinutes = Math.floor(2 + Math.random() * 4);
  const ratingDelta = [-0.1, 0, 0.1][Math.floor(Math.random() * 3)];
  const adjustedRating = Math.min(
    5.0,
    Math.max(4.5, Number((chosen.rating + ratingDelta).toFixed(1)))
  );

  return {
    ...chosen,
    eta: `${randomEtaMinutes} min`,
    rating: adjustedRating,
  };
}

function FindingDriverView({ trip, selectedVehicle, onCancelSearch }) {
  return (
    <div className="relative flex flex-1 flex-col bg-[#F7FAFE]">
      {/* Full-height radar map matching Frame 3 */}
      <MapPreview
        pickup={trip.pickup}
        drop={trip.drop}
        onBack={onCancelSearch}
        vehicleType={selectedVehicle.id}
        mode="searching"
        className="flex-1 min-h-[560px]"
      />

      {/* Bottom floating card + Change Ride button */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-4 pb-6">
        <div className="pointer-events-auto rounded-2xl border border-[#E4EAF2] bg-white px-5 py-5 text-center shadow-[0_12px_32px_rgba(32,44,60,0.12)]">
          <h1 className="font-display text-[17px] font-semibold text-[#202C3C]">
            Finding your {selectedVehicle.name}...
          </h1>
          <p className="mt-1.5 text-[12px] leading-relaxed text-[#64748B]">
            Waiting for a nearby driver to accept your request
          </p>

          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#E4EAF2]">
            <div className="animate-searching-bar h-full w-2/5 rounded-full bg-[#366EB6]" />
          </div>
        </div>

        <button
          type="button"
          onClick={onCancelSearch}
          className="pointer-events-auto mt-3.5 w-full cursor-pointer rounded-xl border border-[#E4EAF2] bg-white px-5 py-3.5 text-[14px] font-semibold text-[#202C3C] shadow-sm transition-colors hover:bg-[#F4F7FC]"
        >
          Change Ride
        </button>
      </div>
    </div>
  );
}

function NoDriversFoundView({ trip, onRetryBooking, onGoHome }) {
  return (
    <div className="flex flex-1 flex-col justify-between bg-[#F8FAFC] px-5 pb-6 pt-16">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E8EEF5] text-[#64748B]">
          <NavigationOff className="h-7 w-7" strokeWidth={1.8} />
        </div>

        <h1 className="mt-5 font-display text-[18px] font-bold text-[#202C3C]">
          No drivers found nearby
        </h1>

        <p className="mt-2 max-w-[260px] text-[13px] leading-relaxed text-[#64748B]">
          We couldn&apos;t find an available ride near you right now. Please try booking again.
        </p>

        <div className="mt-6 flex w-full items-center gap-2.5 rounded-2xl border border-[#E4EAF2] bg-white px-4 py-3.5 text-left shadow-xs">
          <MapPin className="h-4 w-4 shrink-0 text-[#64748B]" strokeWidth={2} />
          <span className="truncate text-[13px] font-medium text-[#202C3C]">
            {trip.distance} &nbsp;·&nbsp; {trip.pickup} → {trip.drop}
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          onClick={onRetryBooking}
          className="w-full cursor-pointer rounded-xl bg-[#366EB6] px-5 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-[#2D5F9D]"
        >
          Book New Ride
        </button>

        <button
          type="button"
          onClick={onGoHome}
          className="w-full cursor-pointer rounded-xl border border-[#E4EAF2] bg-white px-5 py-3.5 text-[14px] font-semibold text-[#202C3C] transition-colors hover:bg-[#F4F7FC]"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState('vehicle-choice');
  const [navDirection, setNavDirection] = useState(null);
  const [riders, setRiders] = useState(1);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [assignedDriver, setAssignedDriver] = useState(rideData.driver);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const waitTimerRef = useRef(null);
  const bookingAttemptRef = useRef(0);

  const selectedVehicle =
    rideData.vehicles.find((vehicle) => vehicle.id === selectedVehicleId) || null;

  useEffect(() => {
    return () => {
      if (waitTimerRef.current) {
        clearTimeout(waitTimerRef.current);
      }
    };
  }, []);

  const handleRidersChange = (nextRiders) => {
    const clamped = Math.min(4, Math.max(1, nextRiders));
    setRiders(clamped);

    if (selectedVehicleId) {
      const current = rideData.vehicles.find((v) => v.id === selectedVehicleId);
      if (current && clamped > current.maxSeats) {
        setSelectedVehicleId(null);
      }
    }
  };

  const startDriverSearch = ({ forceSuccess = false } = {}) => {
    if (!selectedVehicle) return;
    if (waitTimerRef.current) {
      clearTimeout(waitTimerRef.current);
    }

    bookingAttemptRef.current += 1;
    const isFirstBooking = bookingAttemptRef.current === 1;

    setNavDirection('forward');
    setScreen('finding-driver');

    const waitMs = Math.floor(3000 + Math.random() * 2001); // 3 to 5 seconds
    waitTimerRef.current = setTimeout(() => {
      const shouldFail = !forceSuccess && !isFirstBooking && Math.random() < 0.22;

      if (shouldFail) {
        setNavDirection('forward');
        setScreen('no-drivers');
      } else {
        setAssignedDriver((prev) => pickRandomDriver(prev?.name));
        setNavDirection('forward');
        setScreen('driver-assigned');
      }
      waitTimerRef.current = null;
    }, waitMs);
  };

  const handleCancelSearch = () => {
    if (waitTimerRef.current) {
      clearTimeout(waitTimerRef.current);
      waitTimerRef.current = null;
    }
    setNavDirection('backward');
    setScreen('vehicle-choice');
  };

  const handleGoHome = () => {
    setSelectedVehicleId(null);
    setNavDirection('backward');
    setScreen('vehicle-choice');
  };

  const handleConfirmCancel = () => {
    setIsCancelModalOpen(false);
    setSelectedVehicleId(null);
    setNavDirection('backward');
    setScreen('vehicle-choice');
  };

  const slideAnimationClass =
    navDirection === 'forward'
      ? 'animate-slide-right'
      : navDirection === 'backward'
      ? 'animate-slide-left'
      : '';

  return (
    <div className="min-h-screen w-full bg-[#F4F7FC] sm:flex sm:items-center sm:justify-center">
      <main className="w-full min-h-screen sm:max-w-[420px] sm:mx-auto sm:my-6 sm:min-h-[844px] sm:rounded-[32px] sm:shadow-2xl sm:border sm:border-[#E4EAF2] overflow-hidden bg-white flex flex-col">
        <div key={screen} className={`flex flex-1 flex-col ${slideAnimationClass}`}>
          {screen === 'vehicle-choice' || !selectedVehicle ? (
            <VehicleChoice
              trip={rideData.trip}
              vehicles={rideData.vehicles}
              riders={riders}
              onRidersChange={handleRidersChange}
              selectedVehicleId={selectedVehicleId}
              onSelectVehicle={setSelectedVehicleId}
              onBookRide={() => startDriverSearch()}
            />
          ) : screen === 'finding-driver' ? (
            <FindingDriverView
              trip={rideData.trip}
              selectedVehicle={selectedVehicle}
              onCancelSearch={handleCancelSearch}
            />
          ) : screen === 'no-drivers' ? (
            <NoDriversFoundView
              trip={rideData.trip}
              onRetryBooking={() => startDriverSearch({ forceSuccess: true })}
              onGoHome={handleGoHome}
            />
          ) : (
            <DriverAssigned
              trip={rideData.trip}
              driver={assignedDriver}
              selectedVehicle={selectedVehicle}
              riders={riders}
              onRequestCancel={() => setIsCancelModalOpen(true)}
            />
          )}
        </div>
      </main>

      <ConfirmCancelModal
        isOpen={isCancelModalOpen}
        onKeepRide={() => setIsCancelModalOpen(false)}
        onConfirmCancel={handleConfirmCancel}
      />
    </div>
  );
}
