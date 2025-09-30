import { useState } from 'react';
import Layout from '@/components/Layout';
import KPICard from '@/components/KPICard';
import { getTripsAnalytics, mockDrivers } from '@/lib/mockData';
import { getFilteredVehicles, getFilteredTrips } from '@/lib/dataFilters';
import { Route, Clock, TrendingUp, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TripsUtilization = () => {
  const [dateFrom, setDateFrom] = useState('2024-03-01');
  const [dateTo, setDateTo] = useState('2024-03-31');
  const [selectedVehicle, setSelectedVehicle] = useState('all');

  const vehicles = getFilteredVehicles();
  const trips = getFilteredTrips();
  const analytics = getTripsAnalytics();
  
  const filteredTrips = selectedVehicle === 'all' 
    ? trips 
    : trips.filter(t => t.vehicleId === selectedVehicle);

  const completedTrips = filteredTrips.filter(t => t.status === 'completed');
  const avgDistance = completedTrips.reduce((sum, t) => sum + t.distance, 0) / completedTrips.length || 0;
  
  const chartData = analytics.tripsByVehicle.map(item => ({
    name: item.licensePlate,
    trips: item.tripCount,
  }));

  const getDriver = (driverId: string) => mockDrivers.find(d => d.driverId === driverId);
  const getVehicle = (vehicleId: string) => vehicles.find(v => v.vehicleId === vehicleId);

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Trips & Utilization</h1>
          <p className="text-muted-foreground">Fleet performance and vehicle utilization metrics</p>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateFrom">Date From</Label>
                <Input
                  id="dateFrom"
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateTo">Date To</Label>
                <Input
                  id="dateTo"
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicle">Vehicle</Label>
                <Select value={selectedVehicle} onValueChange={setSelectedVehicle}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Vehicles</SelectItem>
                    {vehicles.map(v => (
                      <SelectItem key={v.vehicleId} value={v.vehicleId}>
                        {v.licensePlate} - {v.model}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total Trips"
            value={filteredTrips.length}
            icon={Route}
            subtitle={`${completedTrips.length} completed`}
          />
          <KPICard
            title="Active Trips"
            value={analytics.activeTrips}
            icon={Activity}
          />
          <KPICard
            title="Avg Distance"
            value={`${avgDistance.toFixed(1)} km`}
            icon={TrendingUp}
            subtitle="Per trip"
          />
          <KPICard
            title="Utilization"
            value={`${analytics.utilizationPct}%`}
            icon={Clock}
            trend={{ value: '+5%', positive: true }}
          />
        </div>

        {/* Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Trips by Vehicle</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Bar 
                  dataKey="trips" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Trips Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Trip Details</CardTitle>
            <Button variant="outline" size="sm">
              Export CSV
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Trip ID</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Vehicle</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Driver</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Start Time</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Distance</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTrips.map((trip) => {
                    const vehicle = getVehicle(trip.vehicleId);
                    const driver = getDriver(trip.driverId);
                    return (
                      <tr key={trip.tripId} className="border-b border-border hover:bg-muted/50">
                        <td className="py-3 px-4 text-sm text-foreground font-medium">{trip.tripId}</td>
                        <td className="py-3 px-4 text-sm text-foreground">{vehicle?.licensePlate}</td>
                        <td className="py-3 px-4 text-sm text-foreground">{driver?.name}</td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">
                          {new Date(trip.startTime).toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-sm text-foreground">{trip.distance.toFixed(1)} km</td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            trip.status === 'in-progress' 
                              ? 'bg-primary/10 text-primary' 
                              : trip.status === 'completed'
                              ? 'bg-muted text-foreground'
                              : 'bg-destructive/10 text-destructive'
                          }`}>
                            {trip.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default TripsUtilization;
