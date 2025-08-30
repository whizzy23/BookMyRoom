import Heading from "@/components/Heading";
import getMyBookings from "../actions/getMyBookings";
import BookedRoomCard from "@/components/BookedRoomCard";


const BookingsPage= async()=>{
    const bookings = await getMyBookings();

    return <>
    <Heading title='My Bookings' className="mb-8"/>
    {bookings.length === 0 ? (
      <div className="flex items-center justify-center h-80">
        <p className='text-gray-600 text-center'>You have no bookings</p>
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {bookings.map((booking) => (
          <BookedRoomCard key={booking.$id} booking={booking} />
        ))}
      </div>
    )}
  </>
}
export default BookingsPage;