import Image from "next/image";
import Link from "next/link";
import { FaMapMarkerAlt, FaClock, FaDollarSign, FaEye } from "react-icons/fa";

const RoomCard = ({ room }) => {
  const bucketId = process.env.NEXT_PUBLIC_APPWRITE_STORAGE_BUCKET_ROOMS;
  const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT;
  const imageUrl = `https://cloud.appwrite.io/v1/storage/buckets/${bucketId}/files/${room.image}/view?project=${projectId}`;

  const imageSrc = room.image ? imageUrl : '/no-image.jpg';

  return (
    <div className="group card card-hover overflow-hidden">
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <Image
          src={imageSrc}
          width={400}
          height={250}
          alt={room.name}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Price Badge */}
        <div className="absolute top-4 right-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-medium">
          ${room.price_per_hour}/hr
        </div>
        
        {/* Availability Badge */}
        <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-semibold text-white shadow-medium ${
          room.availability === 'Available' 
            ? 'bg-gradient-to-r from-success-500 to-success-600' 
            : 'bg-gradient-to-r from-warning-500 to-warning-600'
        }`}>
          {room.availability}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary-600 transition-colors duration-300">
          {room.name}
        </h3>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-start space-x-3">
            <FaMapMarkerAlt className="w-4 h-4 text-primary-500 mt-1 flex-shrink-0" />
            <p className="text-gray-600 text-sm leading-relaxed">{room.address}</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <FaClock className="w-4 h-4 text-secondary-500" />
            <span className="text-gray-600 text-sm">{room.availability}</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <FaDollarSign className="w-4 h-4 text-accent-500" />
            <span className="text-gray-600 text-sm">${room.price_per_hour} per hour</span>
          </div>
        </div>

        {/* Action Button */}
        <Link
          href={`/rooms/${room.$id}`}
          className="group/btn w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 px-6 rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2"
        >
          <FaEye className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
          <span>View Details</span>
        </Link>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default RoomCard;