'use client';

import PropertyGrid from '@/components/shared/Hotels';
import { getPropertyByRole } from './api/api';
import { IProperty } from './types/types';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function HotelsPage() {
  const [properties, setProperties] = useState<IProperty[]>([]);
  const [currentLevel, setCurrentLevel] = useState<number>(0);
  const fetchProperties = async (level: number) => {
    try {
      const response = await getPropertyByRole(level);
      if (response.success) {
        setProperties(response.data);
        toast.success('Properties fetched successfully');
      } else {
        toast.error(response.message || 'Failed to fetch');
      }
    } catch (error) {
      toast.error('Failed to fetch properties');
    }
  };

  useEffect(() => {
    fetchProperties(currentLevel);
  }, [currentLevel]);


  return (
    <div className="space-y-6 p-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Hotels & Properties</h1>
        <p className="text-sm text-gray-600 mt-1">
          Manage all your hotel properties and their performance
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <PropertyGrid
          data={properties} // Pass all fetched properties
          searchKey="propertyName"
          searchPlaceholder="Search hotels..."
        />
      </div>
    </div>
  );
}