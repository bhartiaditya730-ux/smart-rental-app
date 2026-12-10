import { Address, SelectedLocation } from '@/types';

// Mock user addresses
export const MOCK_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    userId: 'user-1',
    label: 'home',
    title: 'Home',
    addressLine1: 'A-402, Sunshine Residency',
    addressLine2: 'Near Katraj Chowk',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411046',
    latitude: 18.4654,
    longitude: 73.8567,
    isDefault: true,
    createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
  },
  {
    id: 'addr-2',
    userId: 'user-1',
    label: 'work',
    title: 'Office',
    addressLine1: 'Tower B, 5th Floor, Cyber City',
    addressLine2: 'Magarpatta Road, Hadapsar',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411028',
    latitude: 18.5089,
    longitude: 73.9260,
    isDefault: false,
    createdAt: new Date(Date.now() - 86400000 * 15).toISOString(),
  },
  {
    id: 'addr-3',
    userId: 'user-1',
    label: 'other',
    title: 'Parents House',
    addressLine1: 'Plot 15, Shivaji Nagar',
    addressLine2: 'Near Bhusari Colony',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411052',
    latitude: 18.5310,
    longitude: 73.8477,
    isDefault: false,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
];

// Serviceable areas for Pune
export const MOCK_SERVICEABLE_AREAS: SelectedLocation[] = [
  {
    id: 'area-1',
    name: 'Katraj',
    latitude: 18.4654,
    longitude: 73.8567,
    fullAddress: 'Katraj, Pune, Maharashtra 411046',
  },
  {
    id: 'area-2',
    name: 'Narhe',
    latitude: 18.5742,
    longitude: 73.8368,
    fullAddress: 'Narhe, Pune, Maharashtra 411041',
  },
  {
    id: 'area-3',
    name: 'Ambegaon',
    latitude: 18.5845,
    longitude: 73.8042,
    fullAddress: 'Ambegaon, Pune, Maharashtra 411033',
  },
  {
    id: 'area-4',
    name: 'Dhayari',
    latitude: 18.4691,
    longitude: 73.9026,
    fullAddress: 'Dhayari, Pune, Maharashtra 411047',
  },
  {
    id: 'area-5',
    name: 'Hadapsar',
    latitude: 18.5089,
    longitude: 73.9260,
    fullAddress: 'Hadapsar, Pune, Maharashtra 411028',
  },
  {
    id: 'area-6',
    name: 'Kothrud',
    latitude: 18.5074,
    longitude: 73.8077,
    fullAddress: 'Kothrud, Pune, Maharashtra 411038',
  },
  {
    id: 'area-7',
    name: 'Wakad',
    latitude: 18.5984,
    longitude: 73.7632,
    fullAddress: 'Wakad, Pune, Maharashtra 411057',
  },
  {
    id: 'area-8',
    name: 'Baner',
    latitude: 18.5593,
    longitude: 73.7789,
    fullAddress: 'Baner, Pune, Maharashtra 411045',
  },
];

// Default location (Katraj)
export const DEFAULT_LOCATION: SelectedLocation = {
  id: 'area-1',
  name: 'Katraj',
  latitude: 18.4654,
  longitude: 73.8567,
  fullAddress: 'Katraj, Pune, Maharashtra 411046',
};

// Address lookup
export const ADDRESS_BY_ID: Record<string, Address> = {};
MOCK_ADDRESSES.forEach(addr => {
  ADDRESS_BY_ID[addr.id] = addr;
});