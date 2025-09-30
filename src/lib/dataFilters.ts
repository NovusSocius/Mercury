import { getCurrentUser } from './auth';
import { 
  mockVehicles, 
  mockDrivers, 
  mockTrips, 
  mockMaintenance, 
  mockFuel, 
  mockOrders,
  Vehicle,
  Driver,
  Trip,
  MaintenanceRecord,
  FuelRecord,
  CustomerOrder
} from './mockData';

// Filter data based on user role and fleet
export const getFilteredVehicles = (): Vehicle[] => {
  const user = getCurrentUser();
  if (!user) return [];
  
  if (user.role === 'admin') return mockVehicles;
  if (user.role === 'fleet_manager' && user.fleetId) {
    return mockVehicles.filter(v => v.fleetId === user.fleetId);
  }
  if (user.role === 'driver' && user.driverId) {
    const driver = mockDrivers.find(d => d.driverId === user.driverId);
    if (driver?.assignedVehicleId) {
      return mockVehicles.filter(v => v.vehicleId === driver.assignedVehicleId);
    }
  }
  return [];
};

export const getFilteredDrivers = (): Driver[] => {
  const user = getCurrentUser();
  if (!user) return [];
  
  if (user.role === 'admin') return mockDrivers;
  if (user.role === 'fleet_manager' && user.fleetId) {
    return mockDrivers.filter(d => d.fleetId === user.fleetId);
  }
  if (user.role === 'driver' && user.driverId) {
    return mockDrivers.filter(d => d.driverId === user.driverId);
  }
  return [];
};

export const getFilteredTrips = (): Trip[] => {
  const user = getCurrentUser();
  if (!user) return [];
  
  if (user.role === 'admin') return mockTrips;
  
  const vehicles = getFilteredVehicles();
  const vehicleIds = vehicles.map(v => v.vehicleId);
  
  if (user.role === 'driver' && user.driverId) {
    return mockTrips.filter(t => t.driverId === user.driverId);
  }
  
  return mockTrips.filter(t => vehicleIds.includes(t.vehicleId));
};

export const getFilteredMaintenance = (): MaintenanceRecord[] => {
  const user = getCurrentUser();
  if (!user) return [];
  
  if (user.role === 'admin' || user.role === 'maintenance' || user.role === 'finance') {
    return mockMaintenance;
  }
  
  const vehicles = getFilteredVehicles();
  const vehicleIds = vehicles.map(v => v.vehicleId);
  
  return mockMaintenance.filter(m => vehicleIds.includes(m.vehicleId));
};

export const getFilteredFuel = (): FuelRecord[] => {
  const user = getCurrentUser();
  if (!user) return [];
  
  if (user.role === 'admin' || user.role === 'finance') {
    return mockFuel;
  }
  
  const vehicles = getFilteredVehicles();
  const vehicleIds = vehicles.map(v => v.vehicleId);
  
  return mockFuel.filter(f => vehicleIds.includes(f.vehicleId));
};

export const getFilteredOrders = (): CustomerOrder[] => {
  const user = getCurrentUser();
  if (!user) return [];
  
  if (user.role === 'admin') return mockOrders;
  
  if (user.role === 'driver' && user.driverId) {
    return mockOrders.filter(o => o.driverId === user.driverId);
  }
  
  if (user.role === 'fleet_manager' && user.fleetId) {
    const drivers = getFilteredDrivers();
    const driverIds = drivers.map(d => d.driverId);
    return mockOrders.filter(o => o.driverId && driverIds.includes(o.driverId));
  }
  
  return [];
};
