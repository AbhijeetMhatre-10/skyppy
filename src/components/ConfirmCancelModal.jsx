import { useEffect } from 'react';

export default function ConfirmCancelModal({ isOpen, onKeepRide, onConfirmCancel }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onKeepRide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onKeepRide]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/75 px-5 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cancel-modal-title"
      aria-describedby="cancel-modal-desc"
    >
      <div className="w-full max-w-[330px] rounded-2xl bg-white p-6 text-center shadow-2xl">
        <h2
          id="cancel-modal-title"
          className="font-display text-[18px] font-bold text-[#202C3C]"
        >
          Cancel this ride?
        </h2>

        <p
          id="cancel-modal-desc"
          className="mt-2 text-[13px] leading-relaxed text-[#64748B]"
        >
          Are you sure you want to cancel your ride request and go back?
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onKeepRide}
            className="cursor-pointer rounded-xl bg-[#F1F5F9] px-4 py-3 text-[13px] font-semibold text-[#202C3C] transition-colors hover:bg-[#E2E8F0]"
          >
            No, Keep Ride
          </button>
          <button
            type="button"
            onClick={onConfirmCancel}
            className="cursor-pointer rounded-xl bg-[#DC4545] px-4 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#B91C1C]"
          >
            Yes, Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
