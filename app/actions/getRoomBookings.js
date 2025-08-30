'use server';

import { createAdminClient } from '@/config/appwrite';
import { Query } from 'node-appwrite';

async function getRoomBookings(roomId) {
  try {
    const { databases } = await createAdminClient();

    // Fetch all bookings for the specific room
    const { documents: bookings } = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_BOOKINGS,
      [Query.equal('room_id', roomId)]
    );

    return bookings;
  } catch (error) {
    console.log('Failed to get room bookings:', error.message || error);
    return [];
  }
}

export default getRoomBookings;
