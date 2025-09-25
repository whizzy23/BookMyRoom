'use client';
import { toast } from 'react-toastify';
import { FaTimes, FaExclamationTriangle } from 'react-icons/fa';
import cancelBooking from '@/app/actions/cancelBooking';
import { useState } from 'react';

const CancelBookingButton = ({ bookingId, onCancelSuccess }) => {
  const [isCancelling, setIsCancelling] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleCancelClick = () => {
    setShowModal(true);
  };

  const handleConfirmCancel = async () => {
    setIsCancelling(true);
    try {
      const result = await cancelBooking(bookingId);
      if (result.success) {
        toast.success('Booking cancelled successfully! ❌');
        if (onCancelSuccess) onCancelSuccess(bookingId);
      } else {
        toast.error(result.error || 'Failed to cancel booking');
      }
    } catch (error) {
      console.log('Failed to cancel booking', error);
      toast.error('Failed to cancel booking. Please try again.');
    } finally {
      setIsCancelling(false);
      setShowModal(false);
    }
  };

  return (
    <>
      <button
        onClick={handleCancelClick}
        disabled={isCancelling}
        className="w-full bg-gradient-to-r from-warning-500 to-warning-600 hover:from-warning-600 hover:to-warning-700 disabled:from-warning-400 disabled:to-warning-500 text-white font-semibold py-3 px-4 rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center space-x-2 group"
      >
        {isCancelling ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            <span>Cancelling...</span>
          </>
        ) : (
          <>
            <FaTimes className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
            <span>Cancel Booking</span>
          </>
        )}
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full text-center animate-fade-in-up">
            <div className="flex flex-col items-center space-y-3">
              <FaExclamationTriangle className="w-10 h-10 text-warning-500 mb-2" />
              <h2 className="text-lg font-bold text-gray-800">Cancel Booking?</h2>
              <p className="text-gray-600 mb-4">Are you sure you want to cancel this booking? This action cannot be undone.</p>
              <div className="flex space-x-3 justify-center">
                <button
                  onClick={handleConfirmCancel}
                  disabled={isCancelling}
                  className="bg-warning-600 hover:bg-warning-700 text-white font-semibold px-5 py-2 rounded-lg shadow transition-all duration-200 disabled:opacity-60"
                >
                  {isCancelling ? 'Cancelling...' : 'Yes, Cancel'}
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  disabled={isCancelling}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-5 py-2 rounded-lg shadow transition-all duration-200"
                >
                  No, Go Back
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CancelBookingButton;