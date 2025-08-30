import Link from 'next/link';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaEye, FaBuilding } from 'react-icons/fa';
import CancelBookingButton from './CancelBookingButton';

const BookedRoomCard = ({ booking }) => {
  const { room_id: room } = booking;

  const formatDate = (dateString) => {
    const date = new Date(dateString);

    // Get month
    const options = { month: 'short' };
    const month = date.toLocaleString('en-US', options, { timeZone: 'UTC' });

    // Get day
    const day = date.getUTCDate();

    // Format time
    const timeOptions = {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
      timeZone: 'UTC',
    };

    const time = date.toLocaleString('en-US', timeOptions);

    return `${month} ${day} at ${time}`;
  };

  return (
    <div className="group card card-hover overflow-hidden animate-fade-in-up">
      {/* Header */}
      <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 p-6 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <FaBuilding className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xl font-bold">{room.name}</h4>
            <p className="text-secondary-100 text-sm">Booked Room</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="space-y-4 mb-6">
          {/* Check In */}
          <div className="flex items-start space-x-3">
            <FaCalendarAlt className="w-4 h-4 text-primary-500 mt-1 flex-shrink-0" />
            <div>
              <span className="text-sm font-medium text-gray-500">Check In</span>
              <p className="text-gray-800 font-semibold">{formatDate(booking.check_in)}</p>
            </div>
          </div>

          {/* Check Out */}
          <div className="flex items-start space-x-3">
            <FaClock className="w-4 h-4 text-accent-500 mt-1 flex-shrink-0" />
            <div>
              <span className="text-sm font-medium text-gray-500">Check Out</span>
              <p className="text-gray-800 font-semibold">{formatDate(booking.check_out)}</p>
            </div>
          </div>

          {/* Room Address */}
          <div className="flex items-start space-x-3">
            <FaMapMarkerAlt className="w-4 h-4 text-secondary-500 mt-1 flex-shrink-0" />
            <div>
              <span className="text-sm font-medium text-gray-500">Location</span>
              <p className="text-gray-600 text-sm">{room.address}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href={`/rooms/${room.$id}`}
            className="btn-primary flex-1 flex items-center justify-center space-x-2 group/btn"
          >
            <FaEye className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
            <span>View Room</span>
          </Link>

          <div className="flex-1">
            <CancelBookingButton bookingId={booking.$id} />
          </div>
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary-500/5 to-primary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default BookedRoomCard;