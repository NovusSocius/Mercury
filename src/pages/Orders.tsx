import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { getFilteredOrders } from "@/lib/dataFilters";
import { mockVehicles, mockDrivers } from "@/lib/mockData";
import { Package } from "lucide-react";

const Orders = () => {
  const orders = getFilteredOrders();

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'default';
      case 'in-transit':
        return 'secondary';
      case 'pending':
        return 'outline';
      case 'cancelled':
        return 'destructive';
      default:
        return 'default';
    }
  };

  const getVehiclePlate = (vehicleId: string | null) => {
    if (!vehicleId) return 'Not assigned';
    const vehicle = mockVehicles.find(v => v.vehicleId === vehicleId);
    return vehicle?.licensePlate || vehicleId;
  };

  const getDriverName = (driverId: string | null) => {
    if (!driverId) return 'Not assigned';
    const driver = mockDrivers.find(d => d.driverId === driverId);
    return driver?.name || driverId;
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Package className="h-8 w-8 text-warning" />
          <h1 className="text-3xl font-bold">Orders</h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Customer Orders ({orders.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Delivery Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Driver</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Scheduled</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.orderId}>
                    <TableCell className="font-medium">{order.orderId}</TableCell>
                    <TableCell>{order.deliveryAddress}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(order.orderStatus)}>
                        {order.orderStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>{getDriverName(order.driverId)}</TableCell>
                    <TableCell>{getVehiclePlate(order.vehicleId)}</TableCell>
                    <TableCell>{new Date(order.scheduledDelivery).toLocaleString()}</TableCell>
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

export default Orders;
