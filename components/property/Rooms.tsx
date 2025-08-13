import React, { useEffect, useState } from 'react';
import Loader from '../Loader/Loader';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { deleteRoom, updateRoom } from "./api/room";
import { getPropertyDetails } from "./api/propertyDetails";
import toast from 'react-hot-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import {
  MoreVertical,
  Bed,
  Wifi,
  Waves,
  Dumbbell,
  Utensils,
  Car,
  Bell,
  Shirt,
  Snowflake,
  Coffee,
  PawPrint,
  Building,
  Clipboard,
  Tv,
  Briefcase,
  Bath,
  Volume2,
  MoreHorizontal,
  PenTool,
  Trash
} from 'lucide-react';
import ImageSlider from '@/components/shared/ImageSlider'; // Assuming this is the correct path to your ImageSlider
import { IRoom, IRoomAmenities } from "./types/types";
import { Button } from '../ui/button';

interface PropertyId {
  propertyId: string;
}

// Helper function to get a lucide-react icon for a given amenity key
const getAmenityIcon = (key: string) => {
  switch (key) {
    case 'free_wifi': return <Wifi className="h-5 w-5" />;
    case 'swimming_pool': return <Waves className="h-5 w-5" />;
    case 'gym_fitness_center': return <Dumbbell className="h-5 w-5" />;
    case 'restaurant': return <Utensils className="h-5 w-5" />;
    case 'parking': return <Car className="h-5 w-5" />;
    case 'room_service': return <Bell className="h-5 w-5" />;
    case 'laundry_service': return <Shirt className="h-5 w-5" />;
    case 'air_conditioning': return <Snowflake className="h-5 w-5" />;
    case 'coffee_tea_maker': return <Coffee className="h-5 w-5" />;
    case 'pet_friendly': return <PawPrint className="h-5 w-5" />;
    case 'conference_room': return <Building className="h-5 w-5" />;
    case 'daily_housekeeping': return <Clipboard className="h-5 w-5" />;
    case 'flat_screen_tv': return <Tv className="h-5 w-5" />;
    case 'work_desk': return <Briefcase className="h-5 w-5" />;
    case 'private_bathroom': return <Bath className="h-5 w-5" />;
    case 'extra_bed_available': return <Bed className="h-5 w-5" />;
    case 'soundproof_walls': return <Volume2 className="h-5 w-5" />;
    default: return <MoreHorizontal className="h-5 w-5" />;
  }
};

export default function Rooms({ propertyId }: PropertyId) {
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState<IRoom[]>([]);

  useEffect(() => {
    if (!propertyId) {
      toast.error("Property id not found");
      return;
    }
    fetchRoom(propertyId);
  }, [propertyId]);

  const fetchRoom = async (propertyId: string) => {
    setLoading(true);
    try {
      const response = await getPropertyDetails(propertyId);
      if (response.success && response.data?.propertyRoom) {
        const data = response.data.propertyRoom;
        setRooms(data);
      } else {
        toast.error(response.message);
        setRooms([]);
      }
    } catch (error: any) {
      toast.error(error?.message || "Failed to fetch room details");
      setRooms([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Loader text="Loading Rooms" />
    );
  }

  return (
    <div className="bg-white text-black font-sans p-8  mx-auto">
      {rooms.length > 0 ? (
        <div className="space-y-6">
          {rooms.map((room) => (
            <Card key={room._id} className="shadow-none border-t-0 border-l-0 border-r-0 rounded-none md:border-t md:border-l md:border-r  md:rounded-lg">
              <CardHeader>
                <div className='flex w-full justify-between items-center'> {/* Added items-center for vertical alignment */}
                  <CardTitle>{room.roomName}</CardTitle>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                        <span className="sr-only">Room Actions</span> {/* For accessibility */}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-24">
                      {/* Edit Button */}
                      <DropdownMenuItem onClick={() => alert(`Edit room: ${room.roomName}`)} className="flex items-center">
                        <PenTool className='h-4 w-4 mr-2' />
                        <span>Edit</span>
                      </DropdownMenuItem>
                      {/* Delete Button */}
                      <DropdownMenuItem onClick={() => alert(`Delete room: ${room.roomName}`)} className="flex items-center text-red-600 focus:text-red-700">
                        <Trash className='h-4 w-4 mr-2' />
                        <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardDescription className="flex items-center space-x-2 text-gray-500">
                  <span>{room.roomType}</span>
                  <span className="text-gray-400">•</span>
                  <span>{room.roomSize} {room.roomUnit}</span>
                  <span className="text-gray-400">•</span>
                  <span>{room.totalRoom} Rooms</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Room Images */}
                  <div className="md:col-span-1 lg:col-span-1">
                    {room.image && room.image.length > 0 ? (
                      <ImageSlider images={room.image} height="h-60" />
                    ) : (
                      <div className="h-60 bg-gray-200 flex items-center justify-center rounded-lg">
                        <p className="text-gray-500">No room images</p>
                      </div>
                    )}
                  </div>

                  {/* Room Details */}
                  <div className="space-y-4 md:col-span-1 lg:col-span-1">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Description</h4>
                      <p className="text-sm text-gray-700">{room.description}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-1 text-sm">Occupancy</h5>
                        <p className="text-sm text-gray-700">
                          {room.maxNumberOfAdults} adults, {room.maxNumberOfChildren} children
                        </p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-1 text-sm">View</h5>
                        <p className="text-sm text-gray-700">{room.roomView}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-1 text-sm">Beds & Rooms</h5>
                        <p className="text-sm text-gray-700">
                          {room.numberOfBedrooms} bedrooms, {room.numberOfLivingRoom} living rooms
                        </p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-1 text-sm">Smoking Policy</h5>
                        <p className="text-sm text-gray-700">{room.smokingPolicy}</p>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-1 lg:col-span-1">
                    <div className='w-full'>
                      <div className='w-full flex justify-between'>
                        <h4 className="font-semibold text-gray-900 mb-2">Room Amenities</h4>
                        <Button className='h-8 w-12  '>
                          <PenTool className='h-6' />
                        </Button>
                      </div>
                    </div>
                    {room.amenities?.amenities ? (
                      <ul className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                        {Object.entries(room.amenities.amenities).map(([key, value]) =>
                          value && (
                            <li key={key} className="flex items-center capitalize">
                              {getAmenityIcon(key)}
                              <span className="ml-2">
                                {key.replace(/_/g, ' ')}
                              </span>
                            </li>
                          )
                        )}
                      </ul>
                    ) : (
                      <p className="text-gray-500">No amenities available for this room.</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Bed className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No room types configured</p>
        </div>
      )}
    </div>
  );
}