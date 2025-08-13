'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react'; 
import { IProperty } from '@/app/app/property/types/types';
import Image from 'next/image';

interface DataTableProps {
  data: IProperty[]; // This will now receive ALL properties
  searchKey?: string;
  searchPlaceholder?: string;
  // itemsPerPage prop removed as it's no longer used for pagination
}

export default function PropertyGrid({
  data,
  searchKey = 'propertyName',
  searchPlaceholder = 'Search properties...',
}: DataTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  // currentPage state removed
  const router = useRouter();

  // Filter logic remains the same
  const filteredData = (data || []).filter((item) => {
    const value = item[searchKey as keyof IProperty];
    return value
      ? String(value).toLowerCase().includes(searchTerm.toLowerCase())
      : false;
  });


  return (
    <div className="space-y-6">
      {/* Search Bar with a clean look */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative flex-1 max-w-xl w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              // setCurrentPage(1); // No need to reset page on search anymore
            }}
            className="pl-10 h-10 rounded-full bg-white shadow-sm transition-all focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {filteredData.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((property, index) => ( // Directly map filteredData
            <Card
              key={property._id || index}
              className="group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              onClick={() => router.push(`/app/property/${property._id}`)}
            >
              {/* Image Section */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={property.image[0] || '/placeholder-hotel.jpg'}
                  alt={property.propertyName}
                  layout="fill"
                  objectFit="cover"
                  className="transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900 line-clamp-1">
                  {property.propertyName}
                </CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : (
        <div className="h-64 flex items-center justify-center rounded-lg bg-gray-50 text-gray-500 border border-dashed">
          No properties found.
        </div>
      )}

      
    </div>
  );
}