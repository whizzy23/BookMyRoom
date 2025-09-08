import { Suspense } from 'react';
import { Clock, CheckCircle2, Rocket, Building } from 'lucide-react';
import RoomCard from '@/components/RoomCard';
import Heading from '@/components/Heading';
import AnimatedLoader from '@/components/AnimatedLoader';
import DateFilter from '@/components/DateFilter';
import getAllRooms from './actions/getAllRooms';
import getAvailableRooms from './actions/getAvailableRooms';

async function RoomsSection({ searchParams }) {
  let rooms = [];
  let filteredRooms = [];
  let isFiltered = false;
  const params = await searchParams;

  try {
    if (params?.checkIn && params?.checkOut) {
      isFiltered = true;

      filteredRooms = await getAvailableRooms(params.checkIn, params.checkOut);

      if (filteredRooms.error) {
        console.error('Error filtering rooms:', filteredRooms.error);
        rooms = await getAllRooms();
      } else {
        rooms = filteredRooms;
      }
    } else {
      rooms = await getAllRooms();
    }
  } catch (error) {
    console.error('Error fetching rooms:', error);
    rooms = [];
  }

  return (
    <section className="space-y-8">
      <div className="text-center">
        <Heading title={isFiltered ? "Available Rooms for Selected Dates" : "Available Rooms"} />
        <p className="text-gray-600 mt-2">
          {isFiltered 
            ? `Showing rooms available from ${new Date(params.checkIn).toLocaleDateString()} to ${new Date(params.checkOut).toLocaleDateString()}`
            : "Choose from our curated selection of premium spaces"
          }
        </p>
      </div>
      
      {rooms?.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room, index) => (
            <div 
              key={room.$id} 
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <RoomCard room={room} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <Building className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            {isFiltered ? "No rooms available for selected dates" : "No rooms available"}
          </h3>
          <p className="text-gray-500">
            {isFiltered 
              ? "Try adjusting your dates or check back later for availability"
              : "Check back later for new spaces or add your own room!"
            }
          </p>
        </div>
      )}
    </section>
  );
}

// Loading fallback for rooms section
function RoomsLoadingFallback() {
  return (
    <section className="space-y-8">
      <div className="text-center">
        <Heading title="Available Rooms" />
        <p className="text-gray-600 mt-2">Choose from our curated selection of premium spaces</p>
      </div>
      
      <div className="flex justify-center py-16">
        <AnimatedLoader
          variant="wave"
          size="lg"
          text="Loading Available Rooms"
          showText={true}
        />
      </div>
    </section>
  );
}

export default function Home({ searchParams }) {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text animate-fade-in-down">
            Find Your Perfect
            <span className="block text-4xl md:text-5xl mt-2 pb-2">Meeting Space</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up">
            Discover and book premium meeting rooms, conference spaces, and collaborative environments 
            designed to inspire creativity and productivity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up">
            <div className="flex items-center space-x-2 text-sm text-gray-500 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200/50">
              <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
              <span>Rooms available</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200/50">
              <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
              <span>Instant booking</span>
            </div>
          </div>
        </div>
      </section>

      {/* Date Filter Section */}
      <div className="max-w-6xl mx-auto px-4">
        <DateFilter />
      </div>

      {/* Rooms Section with Suspense */}
      <Suspense fallback={<RoomsLoadingFallback />}>
        <RoomsSection searchParams={searchParams} />
      </Suspense>

      {/* Features Section */}
      <section className="py-16 bg-white/60 backdrop-blur-sm rounded-3xl border border-white/20 shadow-soft">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose BookMyRoom?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience the future of room booking with our innovative platform
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Instant Booking</h3>
              <p className="text-gray-600">Book your space in seconds with our streamlined process</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Verified Spaces</h3>
              <p className="text-gray-600">All rooms are verified and quality-checked for your peace of mind</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Flexible Options</h3>
              <p className="text-gray-600">Choose from hourly, daily, or custom booking durations</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
