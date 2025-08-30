import Link from "next/link";
import { FaEye, FaEdit, FaTrash, FaBuilding } from "react-icons/fa";
import DeleteRoomButton from "./DeleteRoomButton";

const MyRoomCard = ({ room }) => {
  return (
    <div className="group card card-hover overflow-hidden animate-fade-in-up">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-6 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <FaBuilding className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xl font-bold">{room.name}</h4>
            <p className="text-primary-100 text-sm">Your Room</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">Status</span>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              room.availability === 'Available' 
                ? 'bg-success-100 text-success-700' 
                : 'bg-warning-100 text-warning-700'
            }`}>
              {room.availability}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">Price</span>
            <span className="text-lg font-bold text-accent-600">${room.price_per_hour}/hr</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href={`/rooms/${room.$id}`}
            className="btn-primary flex-1 flex items-center justify-center space-x-2 group/btn"
          >
            <FaEye className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
            <span>View Details</span>
          </Link>

          <Link
            href={`/rooms/${room.$id}/edit`}
            className="btn-outline flex-1 flex items-center justify-center space-x-2 group/btn"
          >
            <FaEdit className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
            <span>Edit</span>
          </Link>

          <div className="flex-1">
            <DeleteRoomButton roomId={room.$id} />
          </div>
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default MyRoomCard;