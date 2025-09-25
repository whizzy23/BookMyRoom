import Heading from "@/components/Heading";
import MyRoomCard from "@/components/MyRoomCard";
import getMyRooms from "@/app/actions/getMyRooms";

const MyRoomsPage = async () => {
  const rooms = await getMyRooms();
  return (
    <>
      <Heading title="My Rooms" className="mb-12" />
      {rooms.length > 0 ? (
        rooms.map((room) => <MyRoomCard key={room.$id} room={room} />)
      ) : (
        <div className="flex items-center justify-center h-80">
          <p className="text-gray-600 text-center">You do not have any rooms</p>
        </div>
      )}
    </>
  );
};
export default MyRoomsPage;
