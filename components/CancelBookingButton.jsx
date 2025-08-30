'use client';
import { toast } from 'react-toastify';
import { FaTimes, FaExclamationTriangle } from 'react-icons/fa';
import cancelBooking from '@/app/actions/cancelBooking';
import { useState } from 'react';

const CancelBookingButton = ({ bookingId }) => {
  const [isCancelling, setIsCancelling] = useState(false);

  const handleCancelClick = async () => {
    if (!confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) {
      return;
    }

    setIsCancelling(true);
    try {
      const result = await cancelBooking(bookingId);

      if (result.success) {
        toast.success('Booking cancelled successfully! ❌');
        window.location.reload();
      } else {
        toast.error(result.error || 'Failed to cancel booking');
      }
    } catch (error) {
      console.log('Failed to cancel booking', error);
      toast.error('Failed to cancel booking. Please try again.');
    } finally {
      setIsCancelling(false);
    }
  };

  return (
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
  );
};

export default CancelBookingButton;