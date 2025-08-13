import React, { useEffect, useState } from 'react';
import Loader from '../Loader/Loader';
import toast from 'react-hot-toast';
import { IPropertyDetails } from "./types/types";
import { getPropertyDetails, updatePropertyDetails } from "./api/propertyDetails";
import { Button } from '../ui/button';
import { PenTool } from 'lucide-react';

interface PropertyId {
  propertyId: string;
}

export default function PropertyDetails({ propertyId }: PropertyId) {
  const [loading, setLoading] = useState(true);
  const [propertyDetails, setPropertyDetails] = useState<IPropertyDetails>({
    propertyName: "",
    description: "",
    propertyEmail: "",
    destinationType: {
      _id: "",
      description: "",
      destinationTypeName: ""
    },
    propertyCategory: {
      _id: "",
      categoryName: "",
      description: ""
    }, propertyContact: "",
    propertyType: {
      _id: "",
      description: "",
      propertyTypeName: ""
    },
  });

  useEffect(() => {
    if (!propertyId) {
      toast.error("Property id not found");
      return;
    }
    fetchPropertyDetails(propertyId);
  }, [propertyId]);

  const fetchPropertyDetails = async (propertyId: string) => {
    setLoading(true);
    try {
      const response = await getPropertyDetails(propertyId);
      if (response.success) {
        const data = response.data;
        setPropertyDetails({
          propertyName: data.propertyName,
          description: data.description,
          destinationType: data.destinationType,
          propertyCategory: data.propertyCategory,
          propertyContact: data.propertyContact,
          propertyEmail: data.propertyEmail,
          propertyType: data.propertyType,
        });
      } else {
        toast.error(response.message);
      }
    } catch (error: any) {
      toast.error(error?.message || "Failed to fetch property details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
        <Loader text="Loading Property Details" />
    );
  }

  return (
    <div className="bg-white text-black mx-auto font-sans w-11/12 my-6">
      <div className="border-b border-gray-300 pb-4 mb-6">
        <div className='flex w-full justify-between'>

          <h1 className="text-xl font-bold">{propertyDetails.propertyName}</h1>
          <Button className='h-8 w-20 sm:w-24 '>
            <PenTool className='h-4 mx-1' />
            <p className='text-xm'>Edit</p>
          </Button>
        </div>
        <p className="text-sm mt-2 text-justify">{propertyDetails.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
        {/* Contact and Rating Section */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Contact & Details</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-start">
              <span className="font-medium text-gray-700">Email:</span>
              <span>{propertyDetails.propertyEmail}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="font-medium text-gray-700">Contact:</span>
              <span>{propertyDetails.propertyContact}</span>
            </div>

          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">Property Information</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-start">
              <span className="font-medium text-gray-700">Property Type:</span>
              <span>{propertyDetails.propertyType?.propertyTypeName}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="font-medium text-gray-700">Category:</span>
              <span>{propertyDetails.propertyCategory?.categoryName}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="font-medium text-gray-700">Destination:</span>
              <span>{propertyDetails.destinationType?.destinationTypeName}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}