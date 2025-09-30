import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import KPICard from '@/components/KPICard';
import { getCurrentUser } from '@/lib/auth';
import { mockVehicles, getTripsAnalytics } from '@/lib/mockData';
import { getFilteredVehicles, getFilteredTrips, getFilteredMaintenance } from '@/lib/dataFilters';
import { TruckIcon, Route, Wrench, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Index = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  const vehicles = getFilteredVehicles();
  const trips = getFilteredTrips();
  const maintenance = getFilteredMaintenance();
  
  const analytics = getTripsAnalytics();
  const activeVehicles = vehicles.filter(v => v.status === 'active').length;
  const totalMaintenanceCost = maintenance.reduce((sum, m) => sum + m.cost, 0);
  const activeTrips = trips.filter(t => t.status === 'in-progress').length;

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Fleet Overview</h1>
          <p className="text-muted-foreground">Real-time monitoring and fleet analytics</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total Vehicles"
            value={vehicles.length}
            icon={TruckIcon}
            subtitle={`${activeVehicles} active`}
          />
          <KPICard
            title="Active Trips"
            value={activeTrips}
            icon={Route}
            subtitle={`${trips.length} total trips`}
          />
          <KPICard
            title="Fleet Utilization"
            value={`${analytics.utilizationPct}%`}
            icon={Activity}
            trend={{ value: '+5% vs last month', positive: true }}
          />
          <KPICard
            title="Maintenance Cost"
            value={`$${totalMaintenanceCost.toFixed(0)}`}
            icon={Wrench}
            subtitle="Last 30 days"
          />
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Trips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {trips.slice(0, 5).map((trip) => {
                const vehicle = vehicles.find(v => v.vehicleId === trip.vehicleId);
                return (
                  <div key={trip.tripId} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div className="flex items-center gap-4">
                      <div className={`h-2 w-2 rounded-full ${trip.status === 'in-progress' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                      <div>
                        <p className="font-medium text-foreground">{vehicle?.licensePlate}</p>
                        <p className="text-sm text-muted-foreground">{vehicle?.model}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">{trip.distance.toFixed(1)} km</p>
                      <p className="text-xs text-muted-foreground capitalize">{trip.status}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Index;
