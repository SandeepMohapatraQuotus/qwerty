'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ImageSlider from '@/components/shared/ImageSlider';
import { getPropertyId } from "@/app/app/property/api/api";
import { IPropertyAddress, IPropertyDetails } from "../types/types"
import {
  MapPin,
  Calendar,
  Package,
  Building,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PropertyAddress from '@/components/property/Address';
import PropertyDetails from '@/components/property/PropertyDetails';
import PropertyAmenities from '@/components/property/PropertyAmenities';
import Rooms from '@/components/property/Rooms';
import RatePlans from '@/components/property/RatePlans';
import Policy from '@/components/property/Policy';
import BankDetails from '@/components/property/BankDetails';
import Loader from '@/components/Loader/Loader';
export default function PropertyDetailsPage({ params }: any) {
  const [propertyImages, setPropertyImages] = useState<string[]>([])
  const [propertyDetails, setPropertyDetails] = useState<IPropertyDetails>({
    propertyName: "",
    propertyEmail: "",
    description: "",
    destinationType: {
      _id: "",
      description: "",
      destinationTypeName: ""
    },
    propertyCategory: {
      _id: "",
      categoryName: "",
      description: ""
    },
    propertyContact: "",
    propertyRoom: [],
    propertyType: {
      _id: "",
      description: "",
      propertyTypeName: ""
    },
    starRating: "",
    propertyCode: ""
  })

  const [propertyAddress, setPropertyAddress] = useState<IPropertyAddress>({
    addressLine1: "",
    addressLine2: "",
    city: "",
    country: "",
    landmark: "",
    latitude: 0,
    location: "",
    longitude: 0,
    propertyId: "",
    state: "",
    zipCode: 0
  })
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('property');

  const fetchPropertyDetails = async (propertyId: string) => {
    try {
      setLoading(true);
      const response = await getPropertyId(propertyId);

      if (response.data) {
        const data = response.data;

        // Set property details
        setPropertyDetails({
          propertyName: data.propertyName,
          propertyEmail: data.propertyEmail,
          propertyContact: data.propertyContact,
          starRating: data.starRating?.$numberDecimal || data.starRating,

          propertyCategory: data.propertyCategory,
          destinationType: data.destinationType,
          propertyType: data.propertyType,
          propertyRoom: data.propertyRoom,
          description: data.description,
          propertyCode: data.propertyCode
        });
        setPropertyImages(data.image || []);
        if (data.propertyAddress) {
          setPropertyAddress(data.propertyAddress);
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to get Property details");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    if (!params.propertyId) {
      toast.error("Go back and try again");
      return;
    }
    fetchPropertyDetails(params.propertyId);
  }, [params.propertyId])
  const getFullAddress = () => {
    const parts = [
      propertyAddress.city,
      propertyAddress.state,
      propertyAddress.country,
      propertyAddress.zipCode?.toString()
    ].filter(Boolean);

    return parts.join(', ');
  };
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader text='Loading Your Properties' />
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">

        <Card>
          <CardContent className="p-6">
            {propertyImages.length > 0 ? (
              <ImageSlider images={propertyImages} height="h-80" />
            ) : (
              <div className="h-80 bg-gray-200 flex items-center justify-center">
                <p className="text-gray-500">No images available</p>
              </div>
            )}
          </CardContent>
        </Card>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{propertyDetails.propertyName}</h1>
            <p className="text-sm text-gray-600 flex items-center mt-2">
              <MapPin className="h-5 w-5 mr-2" />
              {getFullAddress()}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button className="h-12 w-full">
            <Calendar className="h-5 w-5 mr-2" />
            Create Rate Plan
          </Button>
          <Button className="h-12 w-full">
            <Package className="h-5 w-5 mr-2" />
            Rate Plan Allotment
          </Button>
          <Button className="h-12 w-full">
            <Building className="h-5 w-5 mr-2" />
            Create Inventory
          </Button>
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-1 h-fit">
            <TabsTrigger value="property">Property Details</TabsTrigger>
            <TabsTrigger value="address">Address</TabsTrigger>
            <TabsTrigger value="amenities">Amenities</TabsTrigger>
            <TabsTrigger value="rooms">Rooms</TabsTrigger>
            <TabsTrigger value="rate-plans">Rate Plans</TabsTrigger>
            <TabsTrigger value="policy">Policy</TabsTrigger>
            <TabsTrigger value="bank-details">Bank Details</TabsTrigger>
          </TabsList>
          <TabsContent value="property" className="space-y-6">
            <PropertyDetails propertyId={params.propertyId} />
          </TabsContent>
          <TabsContent value="address">
            <PropertyAddress propertyId={params.propertyId} />
          </TabsContent>
          <TabsContent value="amenities">
            <PropertyAmenities propertyId={params.propertyId} />
          </TabsContent>
          <TabsContent value="rooms" className="space-y-6">
            <Rooms propertyId={params.propertyId} />
          </TabsContent>
          <TabsContent value="rate-plans">
            <RatePlans hotelCode={propertyDetails.propertyCode} />
          </TabsContent>
          <TabsContent value="policy">
            <Policy propertyId={params.propertyId} />
          </TabsContent>
          <TabsContent value="bank-details">
            <BankDetails propertyId={params.propertyId} />
          </TabsContent>


        </Tabs>
      </div>
    </>
  );
}