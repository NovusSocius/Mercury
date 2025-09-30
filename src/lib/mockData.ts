// Mock data for Mercury Fleet Management

export interface Vehicle {
  vehicleId: string;
  licensePlate: string;
  model: string;
  year: number;
  status: 'active' | 'maintenance' | 'inactive';
  lastServiceDate: string;
  lat?: number;
  lng?: number;
}

export interface Driver {
  driverId: string;
  name: string;
  licenseNumber: string;
  contact: string;
  assignedVehicleId: string | null;
}

export interface Trip {
  tripId: string;
  vehicleId: string;
  driverId: string;
  startTime: string;
  endTime: string | null;
  routeId: string;
  status: 'in-progress' | 'completed' | 'cancelled';
  distance: number;
}

export interface MaintenanceRecord {
  maintenanceId: string;
  vehicleId: string;
  serviceDate: string;
  serviceType: string;
  partsUsed: string;
  cost: number;
  vendorId: string;
}

export interface User {
  userId: string;
  username: string;
  password: string;
  role: 'admin' | 'fleet_manager' | 'driver' | 'customer' | 'maintenance' | 'finance';
  name: string;
  contact: string;
}

// Seed data
export const mockVehicles: Vehicle[] = [
  { vehicleId: 'V001', licensePlate: 'ABC-1234', model: 'Ford Transit', year: 2022, status: 'active', lastServiceDate: '2024-01-15', lat: 40.7128, lng: -74.0060 },
  { vehicleId: 'V002', licensePlate: 'DEF-5678', model: 'Mercedes Sprinter', year: 2023, status: 'active', lastServiceDate: '2024-02-10', lat: 40.7580, lng: -73.9855 },
  { vehicleId: 'V003', licensePlate: 'GHI-9012', model: 'Chevrolet Express', year: 2021, status: 'maintenance', lastServiceDate: '2024-03-01', lat: 40.7489, lng: -73.9680 },
  { vehicleId: 'V004', licensePlate: 'JKL-3456', model: 'RAM ProMaster', year: 2023, status: 'active', lastServiceDate: '2024-01-20', lat: 40.7614, lng: -73.9776 },
  { vehicleId: 'V005', licensePlate: 'MNO-7890', model: 'Ford F-150', year: 2022, status: 'active', lastServiceDate: '2024-02-28', lat: 40.7306, lng: -73.9352 },
];

export const mockDrivers: Driver[] = [
  { driverId: 'D001', name: 'John Smith', licenseNumber: 'DL123456', contact: 'john@mercury.com', assignedVehicleId: 'V001' },
  { driverId: 'D002', name: 'Sarah Johnson', licenseNumber: 'DL234567', contact: 'sarah@mercury.com', assignedVehicleId: 'V002' },
  { driverId: 'D003', name: 'Michael Brown', licenseNumber: 'DL345678', contact: 'michael@mercury.com', assignedVehicleId: 'V004' },
  { driverId: 'D004', name: 'Emily Davis', licenseNumber: 'DL456789', contact: 'emily@mercury.com', assignedVehicleId: 'V005' },
];

export const mockTrips: Trip[] = [
  { tripId: 'T001', vehicleId: 'V001', driverId: 'D001', startTime: '2024-03-15T08:00:00', endTime: '2024-03-15T10:30:00', routeId: 'R001', status: 'completed', distance: 45.5 },
  { tripId: 'T002', vehicleId: 'V002', driverId: 'D002', startTime: '2024-03-15T09:00:00', endTime: '2024-03-15T11:00:00', routeId: 'R002', status: 'completed', distance: 32.8 },
  { tripId: 'T003', vehicleId: 'V004', driverId: 'D003', startTime: '2024-03-15T10:00:00', endTime: null, routeId: 'R003', status: 'in-progress', distance: 28.3 },
  { tripId: 'T004', vehicleId: 'V001', driverId: 'D001', startTime: '2024-03-14T14:00:00', endTime: '2024-03-14T16:30:00', routeId: 'R004', status: 'completed', distance: 52.1 },
  { tripId: 'T005', vehicleId: 'V005', driverId: 'D004', startTime: '2024-03-14T08:30:00', endTime: '2024-03-14T12:00:00', routeId: 'R005', status: 'completed', distance: 68.9 },
];

export const mockMaintenance: MaintenanceRecord[] = [
  { maintenanceId: 'M001', vehicleId: 'V001', serviceDate: '2024-01-15', serviceType: 'Oil Change', partsUsed: 'Oil Filter, Engine Oil', cost: 89.99, vendorId: 'VND001' },
  { maintenanceId: 'M002', vehicleId: 'V002', serviceDate: '2024-02-10', serviceType: 'Brake Inspection', partsUsed: 'Brake Pads', cost: 245.50, vendorId: 'VND002' },
  { maintenanceId: 'M003', vehicleId: 'V003', serviceDate: '2024-03-01', serviceType: 'Transmission Service', partsUsed: 'Transmission Fluid', cost: 425.00, vendorId: 'VND001' },
  { maintenanceId: 'M004', vehicleId: 'V004', serviceDate: '2024-01-20', serviceType: 'Tire Rotation', partsUsed: 'None', cost: 65.00, vendorId: 'VND003' },
];

export const mockUsers: User[] = [
  { userId: 'U001', username: 'admin@mercury.com', password: 'admin123', role: 'admin', name: 'Admin User', contact: 'admin@mercury.com' },
  { userId: 'U002', username: 'manager@mercury.com', password: 'manager123', role: 'fleet_manager', name: 'Fleet Manager', contact: 'manager@mercury.com' },
  { userId: 'U003', username: 'driver@mercury.com', password: 'driver123', role: 'driver', name: 'John Smith', contact: 'john@mercury.com' },
  { userId: 'U004', username: 'customer@mercury.com', password: 'customer123', role: 'customer', name: 'Customer User', contact: 'customer@mercury.com' },
  { userId: 'U005', username: 'maintenance@mercury.com', password: 'maint123', role: 'maintenance', name: 'Maintenance User', contact: 'maintenance@mercury.com' },
  { userId: 'U006', username: 'finance@mercury.com', password: 'finance123', role: 'finance', name: 'Finance User', contact: 'finance@mercury.com' },
];

// Analytics computed from mock data
export const getTripsAnalytics = (dateFrom?: string, dateTo?: string) => {
  const tripsByVehicle = mockVehicles.map(v => ({
    vehicleId: v.vehicleId,
    licensePlate: v.licensePlate,
    tripCount: mockTrips.filter(t => t.vehicleId === v.vehicleId).length,
  }));

  const utilizationPct = Math.round((mockVehicles.filter(v => v.status === 'active').length / mockVehicles.length) * 100);

  return {
    totalTrips: mockTrips.length,
    activeTrips: mockTrips.filter(t => t.status === 'in-progress').length,
    tripsByVehicle,
    utilizationPct,
  };
};

export const getMaintenanceAnalytics = () => {
  const costByVehicle = mockVehicles.map(v => ({
    vehicleId: v.vehicleId,
    licensePlate: v.licensePlate,
    totalCost: mockMaintenance.filter(m => m.vehicleId === v.vehicleId).reduce((sum, m) => sum + m.cost, 0),
  }));

  const totalCost = mockMaintenance.reduce((sum, m) => sum + m.cost, 0);

  return {
    totalCost,
    recordCount: mockMaintenance.length,
    costByVehicle,
  };
};
