'use client';
import { useState } from 'react';
import AvailabilityCalendar from './AvailabilityCalendar';
import BookingForm from './BookingForm';

const RoomDetailsWrapper = ({ room, bookings }) => {
  const [selectedDate, setSelectedDate] = useState(null);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  return (
    <>
      {/* Availability Calendar */}
      <div className="mt-8">
        <AvailabilityCalendar 
          roomId={room.$id} 
          existingBookings={bookings}
          onDateSelect={handleDateSelect}
        />
      </div>

      <BookingForm room={room} selectedDate={selectedDate} />
    </>
  );
};

export default RoomDetailsWrapper;
