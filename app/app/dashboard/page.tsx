import KPICard from '@/components/dashboard/KPICard';
import BookingChart from '@/components/dashboard/BookingChart';
import { bookingData } from '@/lib/dummy-data';
import { Building, Users, DollarSign, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-600 mt-1 sm:mt-0">
          Welcome back! Here's what's happening with your properties.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Bookings"
          value="1,247"
          description="This month"
          icon={Building}
          trend={{ value: 12.5, isPositive: true }}
        />
        <KPICard
          title="Revenue"
          value="$125,430"
          description="Monthly revenue"
          icon={DollarSign}
          trend={{ value: 8.2, isPositive: true }}
        />
        <KPICard
          title="Occupancy Rate"
          value="78.5%"
          description="Average across all properties"
          icon={TrendingUp}
          trend={{ value: -2.1, isPositive: false }}
        />
        <KPICard
          title="Active Members"
          value="892"
          description="Registered members"
          icon={Users}
          trend={{ value: 15.3, isPositive: true }}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6">
        <BookingChart data={bookingData} />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Bookings</h3>
          <div className="space-y-3">
            {[
              { property: 'Grand Plaza Hotel', guest: 'John Smith', date: 'Today', amount: '$350' },
              { property: 'Oceanview Resort', guest: 'Sarah Johnson', date: 'Yesterday', amount: '$520' },
              { property: 'City Center Inn', guest: 'Mike Chen', date: '2 days ago', amount: '$280' },
            ].map((booking, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-medium text-gray-900">{booking.property}</p>
                  <p className="text-sm text-gray-600">{booking.guest} • {booking.date}</p>
                </div>
                <span className="font-semibold text-green-600">{booking.amount}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Performance</h3>
          <div className="space-y-3">
            {[
              { name: 'Grand Plaza Hotel', occupancy: 85, revenue: '$12,500' },
              { name: 'Oceanview Resort', occupancy: 92, revenue: '$18,200' },
              { name: 'City Center Inn', occupancy: 76, revenue: '$8,900' },
            ].map((property, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900">{property.name}</p>
                  <span className="text-sm font-semibold text-gray-700">{property.revenue}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${property.occupancy}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-600">{property.occupancy}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}