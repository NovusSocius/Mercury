import Layout from "@/components/Layout";
import KPICard from "@/components/KPICard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getFilteredMaintenance, getFilteredVehicles } from "@/lib/dataFilters";
import { mockVehicles } from "@/lib/mockData";
import { Wrench } from "lucide-react";

const Maintenance = () => {
  const maintenance = getFilteredMaintenance();
  const vehicles = getFilteredVehicles();
  
  const totalCost = maintenance.reduce((sum, m) => sum + m.cost, 0);
  const avgCost = maintenance.length > 0 ? totalCost / maintenance.length : 0;
  const recentServices = maintenance.filter(m => {
    const serviceDate = new Date(m.serviceDate);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return serviceDate >= thirtyDaysAgo;
  }).length;

  const getVehiclePlate = (vehicleId: string) => {
    const vehicle = mockVehicles.find(v => v.vehicleId === vehicleId);
    return vehicle?.licensePlate || vehicleId;
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Wrench className="h-8 w-8 text-warning" />
          <h1 className="text-3xl font-bold">Maintenance</h1>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <KPICard
            title="Total Cost"
            value={`$${totalCost.toFixed(2)}`}
            icon={Wrench}
            subtitle="All maintenance"
          />
          <KPICard
            title="Average Cost"
            value={`$${avgCost.toFixed(2)}`}
            icon={Wrench}
            subtitle="Per service"
          />
          <KPICard
            title="Recent Services"
            value={recentServices.toString()}
            icon={Wrench}
            subtitle="Last 30 days"
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Maintenance Records</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Service Date</TableHead>
                  <TableHead>Service Type</TableHead>
                  <TableHead>Parts Used</TableHead>
                  <TableHead className="text-right">Cost</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {maintenance.map((record) => (
                  <TableRow key={record.maintenanceId}>
                    <TableCell className="font-medium">{getVehiclePlate(record.vehicleId)}</TableCell>
                    <TableCell>{new Date(record.serviceDate).toLocaleDateString()}</TableCell>
                    <TableCell>{record.serviceType}</TableCell>
                    <TableCell>{record.partsUsed}</TableCell>
                    <TableCell className="text-right">${record.cost.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Maintenance;
