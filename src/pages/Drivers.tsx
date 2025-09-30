import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getFilteredDrivers } from "@/lib/dataFilters";
import { mockVehicles } from "@/lib/mockData";
import { Users } from "lucide-react";

const Drivers = () => {
  const drivers = getFilteredDrivers();

  const getVehiclePlate = (vehicleId: string | null) => {
    if (!vehicleId) return 'Unassigned';
    const vehicle = mockVehicles.find(v => v.vehicleId === vehicleId);
    return vehicle?.licensePlate || vehicleId;
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Users className="h-8 w-8 text-warning" />
          <h1 className="text-3xl font-bold">Drivers</h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Fleet Drivers ({drivers.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>License Number</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Assigned Vehicle</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {drivers.map((driver) => (
                  <TableRow key={driver.driverId}>
                    <TableCell className="font-medium">{driver.name}</TableCell>
                    <TableCell>{driver.licenseNumber}</TableCell>
                    <TableCell>{driver.contact}</TableCell>
                    <TableCell>{getVehiclePlate(driver.assignedVehicleId)}</TableCell>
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

export default Drivers;
