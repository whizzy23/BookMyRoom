'use client';
import { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaCalendarAlt, FaCheck, FaTimes } from 'react-icons/fa';

const AvailabilityCalendar = ({ roomId, onDateSelect, existingBookings = [] }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    const days = [];
    
    for (let i = startingDay - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i);
      days.push({ date: prevDate, isCurrentMonth: false, isBooked: false });
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      const currentDate = new Date(year, month, i);
      const isBooked = checkIfDateIsBooked(currentDate);
      days.push({ date: currentDate, isCurrentMonth: true, isBooked });
    }
    
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      const nextDate = new Date(year, month + 1, i);
      days.push({ date: nextDate, isCurrentMonth: false, isBooked: false });
    }
    
    return days;
  };

  const checkIfDateIsBooked = (date) => {
    const isBooked = existingBookings.some(booking => {
      const checkIn = new Date(booking.check_in);
      const checkOut = new Date(booking.check_out);
      const checkDate = new Date(date);
      
      checkDate.setHours(0, 0, 0, 0);
      checkIn.setHours(0, 0, 0, 0);
      checkOut.setHours(0, 0, 0, 0);
      
      const isInRange = checkDate >= checkIn && checkDate <= checkOut;
      
      return isInRange;
    });
    
    return isBooked;
  };

  const handleDateClick = (day) => {
    if (day.isCurrentMonth && !day.isBooked) {
      setSelectedDate(day.date);
      if (onDateSelect) {
        onDateSelect(day.date);
      }
    }
  };

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const getDayClassName = (day) => {
    let baseClasses = 'relative p-3 text-sm rounded-lg transition-all duration-200';
    
    if (!day.isCurrentMonth) {
      return `${baseClasses} text-gray-300 cursor-not-allowed`;
    }
    
    if (day.isBooked) {
      let bookedClasses = `${baseClasses} bg-red-100 text-red-600 cursor-not-allowed`;
      if (isToday(day.date)) {
        bookedClasses += ' ring-2 ring-red-500';
      }
      return bookedClasses;
    }
    
    let availableClasses = `${baseClasses} bg-gray-50 hover:bg-primary-50 text-gray-700 hover:text-primary-700 cursor-pointer`;
    
    if (isToday(day.date)) {
      availableClasses += ' ring-2 ring-primary-500';
    }
    
    if (selectedDate && day.date.toDateString() === selectedDate.toDateString()) {
      availableClasses = `${baseClasses} bg-primary-500 text-white`;
    }
    
    return availableClasses;
  };

  const days = getDaysInMonth(currentDate);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-800 flex items-center">
          <FaCalendarAlt className="mr-2 text-primary-500" />
          Room Availability
        </h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={goToPreviousMonth}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <FaChevronLeft className="w-4 h-4 text-gray-600" />
          </button>
          <span className="text-lg font-medium text-gray-700 min-w-[120px] text-center">
            {formatDate(currentDate)}
          </span>
          <button
            onClick={goToNextMonth}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <FaChevronRight className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => (
          <button
            key={index}
            onClick={() => handleDateClick(day)}
            disabled={!day.isCurrentMonth || day.isBooked}
            className={getDayClassName(day)}
          >
            <span className="block">{day.date.getDate()}</span>
            {day.isBooked && (
              <FaTimes className="absolute top-1 right-1 w-3 h-3 text-red-500" />
            )}
            {!day.isBooked && day.isCurrentMonth && (
              <FaCheck className="absolute top-1 right-1 w-3 h-3 text-green-500 opacity-0 group-hover:opacity-100" />
            )}
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center space-x-6 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gray-50 rounded border"></div>
          <span className="text-gray-600">Available</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-100 rounded border"></div>
          <span className="text-red-600">Booked (Any time during day)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-primary-500 rounded border"></div>
          <span className="text-primary-600">Selected</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gray-50 rounded border ring-2 ring-primary-500"></div>
          <span className="text-primary-600">Today (Available)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-100 rounded border ring-2 ring-red-500"></div>
          <span className="text-red-600">Today (Booked)</span>
        </div>
      </div>

      {selectedDate && (
        <div className="mt-4 p-4 bg-primary-50 rounded-lg border border-primary-200">
          <p className="text-primary-800 text-center">
            Selected: {selectedDate.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      )}
    </div>
  );
};

export default AvailabilityCalendar;
