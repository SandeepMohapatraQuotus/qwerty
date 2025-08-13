'use client';

import DataTable from '@/components/shared/DataTable';
import { mockLogs } from '@/lib/dummy-data';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';

export default function LogsPage() {
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredLogs = mockLogs.filter(log => 
    typeFilter === 'all' || log.type === typeFilter
  );

  const columns = [
    {
      key: 'date',
      header: 'Date',
      width: 'w-40',
      render: (value: string) => format(new Date(value), 'MMM dd, yyyy HH:mm')
    },
    {
      key: 'action',
      header: 'Action',
      width: 'w-48'
    },
    {
      key: 'performedBy',
      header: 'Performed By',
      width: 'w-36'
    },
    {
      key: 'type',
      header: 'Type',
      width: 'w-24',
      render: (value: string) => (
        <Badge variant={value === 'property' ? 'default' : 'secondary'}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </Badge>
      )
    },
    {
      key: 'details',
      header: 'Details'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Activity Logs</h1>
        <p className="text-sm text-gray-600 mt-1 sm:mt-0">
          Track all system activities and changes
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">System Activity</h2>
          <div className="mt-4 sm:mt-0">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="property">Property</SelectItem>
                <SelectItem value="member">Member</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DataTable
          data={filteredLogs}
          columns={columns}
          searchKey="action"
          searchPlaceholder="Search activities..."
          itemsPerPage={15}
        />
      </div>
    </div>
  );
}