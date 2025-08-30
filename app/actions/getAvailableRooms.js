'use server';

import { createAdminClient } from '@/config/appwrite';
import { Query } from 'node-appwrite';
import { DateTime } from 'luxon';

function toUTCDateTime(dateString) {
  return DateTime.fromISO(dateString, { zone: 'utc' }).toUTC();
}

function dateRangesOverlap(checkInA, checkOutA, checkInB, checkOutB) {
  return checkInA <= checkOutB && checkOutA >= checkInB;
}

async function getAvailableRooms(checkIn, checkOut) {
  try {
    const { databases } = await createAdminClient();

    const { documents: rooms } = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ROOMS
    );

    const { documents: allBookings } = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_BOOKINGS
    );

    const filterStartDate = DateTime.fromISO(checkIn, { zone: 'utc' }).startOf('day');
    const filterEndDate = DateTime.fromISO(checkOut, { zone: 'utc' }).endOf('day');

    const availableRooms = rooms.filter(room => {
      let roomBookings;
      if (typeof allBookings[0]?.room_id === 'object' && allBookings[0]?.room_id?.$id) {
        roomBookings = allBookings.filter(booking => booking.room_id?.$id === room.$id);
      } else {
        roomBookings = allBookings.filter(booking => booking.room_id === room.$id);
      }
      
      const hasConflict = roomBookings.some(booking => {
        const bookingCheckIn = toUTCDateTime(booking.check_in);
        const bookingCheckOut = toUTCDateTime(booking.check_out);
        
        return dateRangesOverlap(
          filterStartDate,
          filterEndDate,
          bookingCheckIn,
          bookingCheckOut
        );
      });

      return !hasConflict;
    });

    return availableRooms;
  } catch (error) {
    console.log('Failed to get available rooms:', error.message || error);
    return { error: 'Failed to get available rooms' };
  }
}

export default getAvailableRooms;
