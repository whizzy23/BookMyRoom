'use client';
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState, useTransition } from "react";
import AnimatedLoader from "./AnimatedLoader";
import { toast } from "react-toastify";
import bookRoom from "@/app/actions/bookRoom";
import { FaCalendarAlt, FaClock, FaCheckCircle, FaInfoCircle } from "react-icons/fa";

const BookingForm = ({ room, selectedDate = null }) => {
  const [state, formAction] = useActionState(bookRoom, {});
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [formData, setFormData] = useState({
    check_in_date: '',
    check_in_time: '09:00',
    check_out_date: '',
    check_out_time: '17:00'
  });

  const formatDateForInput = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  useEffect(() => {
    if (selectedDate) {
      setFormData(prev => ({
        ...prev,
        check_in_date: formatDateForInput(selectedDate),
        check_out_date: formatDateForInput(selectedDate),
        check_in_time: '09:00',
        check_out_time: '17:00'
      }));
    }
  }, [selectedDate]);

  useEffect(() => {
    if (state.error) toast.error(state.error);
    if (state.success) {
      toast.success('Room has been booked successfully! 🎉');
      router.push('/bookings');
    }
  }, [state]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getMinDate = () => {
    const today = new Date();
    return formatDateForInput(today);
  };

  const getMinCheckOut = () => {
    return formData.check_in_date || getMinDate();
  };

  return (
    <div className="mt-8 animate-fade-in-up">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-white/20 shadow-soft p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
            <FaCalendarAlt className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Book This Room</h2>
          <p className="text-gray-600">Select your preferred dates and times</p>
        </div>

        {selectedDate && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2 text-green-800">
              <FaInfoCircle className="w-5 h-5" />
              <span className="font-medium">
                Date selected from calendar: {selectedDate.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })} 
              </span>
            </div>
          </div>
        )}

        <form action={(formData) => {
          startTransition(() => formAction(formData));
        }} className="space-y-6">
          <input type="hidden" name="room_id" value={room.$id} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Check-In Date */}
            <div className="space-y-2">
              <label
                htmlFor="check_in_date"
                className="text-sm font-semibold text-gray-700 flex items-center space-x-2"
              >
                <FaCalendarAlt className="w-4 h-4 text-primary-500" />
                <span>Check-In Date</span>
              </label>
              <input
                type="date"
                id="check_in_date"
                name="check_in_date"
                value={formData.check_in_date}
                onChange={handleInputChange}
                min={getMinDate()}
                className="input-field"
                required
              />
            </div>

            {/* Check-In Time */}
            <div className="space-y-2">
              <label
                htmlFor="check_in_time"
                className="text-sm font-semibold text-gray-700 flex items-center space-x-2"
              >
                <FaClock className="w-4 h-4 text-secondary-500" />
                <span>Check-In Time</span>
              </label>
              <input
                type="time"
                id="check_in_time"
                name="check_in_time"
                value={formData.check_in_time}
                onChange={handleInputChange}
                className="input-field"
                required
              />
            </div>

            {/* Check-Out Date */}
            <div className="space-y-2">
              <label
                htmlFor="check_out_date"
                className="text-sm font-semibold text-gray-700 flex items-center space-x-2"
              >
                <FaCalendarAlt className="w-4 h-4 text-accent-500" />
                <span>Check-Out Date</span>
              </label>
              <input
                type="date"
                id="check_out_date"
                name="check_out_date"
                value={formData.check_out_date}
                onChange={handleInputChange}
                min={getMinCheckOut()}
                className="input-field"
                required
              />
            </div>

            {/* Check-Out Time */}
            <div className="space-y-2">
              <label
                htmlFor="check_out_time"
                className="text-sm font-semibold text-gray-700 flex items-center space-x-2"
              >
                <FaClock className="w-4 h-4 text-warning-500" />
                <span>Check-Out Time</span>
              </label>
              <input
                type="time"
                id="check_out_time"
                name="check_out_time"
                value={formData.check_out_time}
                onChange={handleInputChange}
                className="input-field"
                required
              />
            </div>
          </div>

          {/* Room Info Summary */}
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-6 border border-primary-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center space-x-2">
              <FaCheckCircle className="w-5 h-5 text-success-500" />
              <span>Booking Summary</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <span className="font-medium">Room:</span> {room.name}
              </div>
              <div>
                <span className="font-medium">Price:</span> ${room.price_per_hour}/hour
              </div>
              <div>
                <span className="font-medium">Address:</span> {room.address}
              </div>
              <div>
                <span className="font-medium">Availability:</span> 
                <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                  room.availability === 'Available' 
                    ? 'bg-success-100 text-success-700' 
                    : 'bg-warning-100 text-warning-700'
                }`}>
                  {room.availability}
                </span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="btn-primary w-full text-lg py-4 flex items-center justify-center space-x-3 group disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={isPending}
            >
              {isPending ? (
                <AnimatedLoader variant="ring" size="sm" showText={false} />
              ) : (
                <>
                  <FaCheckCircle className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>Confirm Booking</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;