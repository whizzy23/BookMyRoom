'use client';
import { toast } from "react-toastify";
import { FaTrash, FaExclamationTriangle } from "react-icons/fa";
import deleteRoom from "@/app/actions/deleteRoom";
import { useState } from "react";

const DeleteRoomButton = ({ roomId }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this room? This action cannot be undone.'
    );

    if (confirmed) {
      setIsDeleting(true);
      try {
        const response = await deleteRoom(roomId);
        toast.success('Room deleted successfully! 🗑️');
        // Optionally refresh the page or update the UI
        window.location.reload();
      } catch (error) {
        console.log('Failed to delete room', error);
        toast.error('Failed to delete room. Please try again.');
      } finally {
        setIsDeleting(false);
      }
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="w-full bg-gradient-to-r from-error-500 to-error-600 hover:from-error-600 hover:to-error-700 disabled:from-error-400 disabled:to-error-500 text-white font-semibold py-3 px-4 rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center space-x-2 group"
    >
      {isDeleting ? (
        <>
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          <span>Deleting...</span>
        </>
      ) : (
        <>
          <FaTrash className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
          <span>Delete</span>
        </>
      )}
    </button>
  );
};

export default DeleteRoomButton;