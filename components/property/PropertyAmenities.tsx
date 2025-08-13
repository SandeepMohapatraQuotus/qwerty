import React, { useEffect, useState } from 'react';
import Loader from '../Loader/Loader';
import toast from 'react-hot-toast';
import { getPropertyAmenity } from "./api/propertyAmenities";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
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
  Bed,
  Bath,
  Volume2,
  MoreHorizontal,
  PenTool
} from 'lucide-react';
import { Button } from '../ui/button';

interface PropertyId {
  propertyId: string;
}

const getAmenityIcon = (key: string) => {
  switch (key) {
    case 'free_wifi':
      return <Wifi className="h-5 w-5" />;
    case 'swimming_pool':
      return <Waves className="h-5 w-5" />;
    case 'gym_fitness_center':
      return <Dumbbell className="h-5 w-5" />;
    case 'restaurant':
      return <Utensils className="h-5 w-5" />;
    case 'parking':
      return <Car className="h-5 w-5" />;
    case 'room_service':
      return <Bell className="h-5 w-5" />;
    case 'laundry_service':
      return <Shirt className="h-5 w-5" />;
    case 'air_conditioning':
      return <Snowflake className="h-5 w-5" />;
    case 'coffee_tea_maker':
      return <Coffee className="h-5 w-5" />;
    case 'pet_friendly':
      return <PawPrint className="h-5 w-5" />;
    case 'conference_room':
      return <Building className="h-5 w-5" />;
    case 'daily_housekeeping':
      return <Clipboard className="h-5 w-5" />;
    case 'flat_screen_tv':
      return <Tv className="h-5 w-5" />;
    case 'work_desk':
      return <Briefcase className="h-5 w-5" />;
    case 'private_bathroom':
      return <Bath className="h-5 w-5" />;
    case 'extra_bed_available':
      return <Bed className="h-5 w-5" />;
    case 'soundproof_walls':
      return <Volume2 className="h-5 w-5" />;
    default:
      return <MoreHorizontal className="h-5 w-5 text-gray-500" />;
  }
};

export default function PropertyAmenities({ propertyId }: PropertyId) {
  const [loading, setLoading] = useState(true);
  const [propertyAmenities, setPropertyAmenities] = useState<string[]>([]);

  const fetchPropertyAmenity = async (propertyId: string) => {
    setLoading(true);
    try {
      const response = await getPropertyAmenity(propertyId);
      if (response.success) {
        const data = response.data;
        setPropertyAmenities(data);
      } else {
        toast.error(response.message);
        setPropertyAmenities([]);
      }
    } catch (error: any) {
      toast.error(error?.message || "Failed to fetch property details");
      setPropertyAmenities([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!propertyId) {
      toast.error("Property id not found");
      return;
    }
    fetchPropertyAmenity(propertyId);
  }, [propertyId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader text="Loading Property Amenities" />
      </div>
    );
  }

  if (propertyAmenities?.length === 0) {
    return (
      <div className="p-8  mx-auto">
        <Card className="shadow-none border-t-0 border-l-0 border-r-0 rounded-none md:border-t md:border-l md:border-r md:rounded-lg">
          <CardContent className="text-center py-12">
            <h4 className="text-xl font-bold mb-2">No Amenities Found</h4>
            <p className="text-gray-500">There are no amenities configured for this property.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="bg-white text-black font-sans p-8  mx-auto">
      <Card className="shadow-none border-none md:rounded-lg">
        <CardHeader className='flex justify-between w-full flex-row'>
          <CardTitle className="text-xl">Property Amenities</CardTitle>
          <Button className='h-8 w-20 sm:w-24 '>
            <PenTool className='h-4 mx-1' />
            <p className='text-xm'>Edit</p>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-5gap-4 text-sm">
            {propertyAmenities.map((key) => (
              <div key={key} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                {getAmenityIcon(key)}
                <span className="capitalize text-gray-800">
                  {key.replace(/_/g, ' ')}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}