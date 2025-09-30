import Layout from "@/components/Layout";
import KPICard from "@/components/KPICard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getFilteredFuel, getFilteredVehicles } from "@/lib/dataFilters";
import { mockVehicles } from "@/lib/mockData";
import { Fuel as FuelIcon } from "lucide-react";

const Fuel = () => {
  const fuelRecords = getFilteredFuel();
  const vehicles = getFilteredVehicles();
  
  const totalCost = fuelRecords.reduce((sum, f) => sum + f.cost, 0);
  const totalVolume = fuelRecords.reduce((sum, f) => sum + f.fuelVolume, 0);
  const avgPricePerGallon = totalVolume > 0 ? totalCost / totalVolume : 0;

  const getVehiclePlate = (vehicleId: string) => {
    const vehicle = mockVehicles.find(v => v.vehicleId === vehicleId);
    return vehicle?.licensePlate || vehicleId;
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <FuelIcon className="h-8 w-8 text-warning" />
          <h1 className="text-3xl font-bold">Fuel</h1>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <KPICard
            title="Total Cost"
            value={`$${totalCost.toFixed(2)}`}
            icon={FuelIcon}
            subtitle="All fuel purchases"
          />
          <KPICard
            title="Total Volume"
            value={`${totalVolume.toFixed(1)} gal`}
            icon={FuelIcon}
            subtitle="Fuel consumed"
          />
          <KPICard
            title="Avg Price/Gallon"
            value={`$${avgPricePerGallon.toFixed(2)}`}
            icon={FuelIcon}
            subtitle="Per gallon"
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Fuel Records</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Volume (gal)</TableHead>
                  <TableHead className="text-right">Cost</TableHead>
                  <TableHead className="text-right">Price/Gal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fuelRecords.map((record) => (
                  <TableRow key={record.fuelId}>
                    <TableCell className="font-medium">{getVehiclePlate(record.vehicleId)}</TableCell>
                    <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">{record.fuelVolume.toFixed(1)}</TableCell>
                    <TableCell className="text-right">${record.cost.toFixed(2)}</TableCell>
                    <TableCell className="text-right">${(record.cost / record.fuelVolume).toFixed(2)}</TableCell>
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

export default Fuel;
