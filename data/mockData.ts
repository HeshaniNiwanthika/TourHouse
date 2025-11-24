// Mock data for the vehicle rental app

export interface Vehicle {
  id: string;
  title: string;
  type: 'car' | 'van' | 'bike' | 'bicycle' | 'tuk-tuk' | 'suv' | 'scooter' | 'jeep';
  withDriver: boolean;
  pricePerDay: number;
  location: string;
  rating: number;
  reviews: number;
  images: any[];
  description: string;
  features: string[];
  ownerId: string;
  availability: {
    from: string;
    to: string;
  };
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

export interface Owner {
  id: string;
  name: string;
  phone: string;
  whatsapp: string;
  avatar: any;
  rating: number;
  vehiclesListed: number;
  notes?: string;
}

export const mockOwners: Owner[] = [
  {
    id: '1',
    name: 'Rajitha Fernando',
    phone: '+94 77 123 4567',
    whatsapp: '+94 77 123 4567',
    avatar: require('@/assets/images/owner-avatar.jpg'),
    rating: 4.8,
    vehiclesListed: 3,
    notes: 'Pickup available at Colombo Fort Railway Station. Free airport pickup included.',
  },
  {
    id: '2',
    name: 'Sunil Perera',
    phone: '+94 76 234 5678',
    whatsapp: '+94 76 234 5678',
    avatar: require('@/assets/images/owner-avatar.jpg'),
    rating: 4.9,
    vehiclesListed: 5,
    notes: 'Vehicle can be delivered to your hotel. Flexible with pickup times.',
  },
  {
    id: '3',
    name: 'Kumari Silva',
    phone: '+94 75 345 6789',
    whatsapp: '+94 75 345 6789',
    avatar: require('@/assets/images/owner-avatar.jpg'),
    rating: 4.7,
    vehiclesListed: 2,
    notes: 'Experienced driver with 10+ years. Speaks English fluently.',
  },
];

export const mockVehicles: Vehicle[] = [
  {
    id: '1',
    title: 'Toyota Aqua Hybrid 2020',
    type: 'car',
    withDriver: false,
    pricePerDay: 4500,
    location: 'Colombo',
    rating: 4.8,
    reviews: 24,
    images: [
      require('@/assets/images/vehicle1.jpg'),
      require('@/assets/images/vehicle2.jpg'),
      require('@/assets/images/vehicle3.jpg'),
    ],
    description: 'Fuel-efficient hybrid car perfect for city tours and coastal drives. Air-conditioned with GPS navigation.',
    features: [
      'Air Conditioning',
      'GPS Navigation',
      'Bluetooth Audio',
      'Automatic Transmission',
      'Full Insurance',
      'Fuel Efficient',
    ],
    ownerId: '1',
    availability: {
      from: '2025-11-25',
      to: '2025-12-31',
    },
    coordinates: {
      latitude: 6.9271,
      longitude: 79.8612,
    },
  },
  {
    id: '2',
    title: 'Toyota KDH Van with Driver',
    type: 'van',
    withDriver: true,
    pricePerDay: 12000,
    location: 'Kandy',
    rating: 4.9,
    reviews: 18,
    images: [
      require('@/assets/images/vehicle2.jpg'),
      require('@/assets/images/vehicle3.jpg'),
      require('@/assets/images/vehicle1.jpg'),
    ],
    description: '12-seater comfortable van with experienced driver. Perfect for family tours and group travels across Sri Lanka.',
    features: [
      'Experienced Driver',
      'Air Conditioning',
      'Spacious Interior',
      '12 Seats',
      'Luggage Space',
      'All-Island Travel',
    ],
    ownerId: '2',
    availability: {
      from: '2025-11-25',
      to: '2025-12-31',
    },
    coordinates: {
      latitude: 7.2906,
      longitude: 80.6337,
    },
  },
  {
    id: '3',
    title: 'Royal Enfield Classic 350',
    type: 'bike',
    withDriver: false,
    pricePerDay: 3000,
    location: 'Galle',
    rating: 4.7,
    reviews: 31,
    images: [
      require('@/assets/images/vehicle3.jpg'),
      require('@/assets/images/vehicle4.jpg'),
      require('@/assets/images/vehicle5.jpg'),
    ],
    description: 'Classic motorcycle for adventure seekers. Perfect for exploring the south coast and hill country.',
    features: [
      'Helmets Included',
      'Basic Insurance',
      'Well Maintained',
      'Fuel Efficient',
      'Accessories Provided',
    ],
    ownerId: '1',
    availability: {
      from: '2025-11-26',
      to: '2025-12-31',
    },
    coordinates: {
      latitude: 6.0535,
      longitude: 80.2210,
    },
  },
  {
    id: '4',
    title: 'Traditional Tuk-Tuk',
    type: 'tuk-tuk',
    withDriver: true,
    pricePerDay: 2500,
    location: 'Colombo',
    rating: 4.6,
    reviews: 42,
    images: [
      require('@/assets/images/vehicle4.jpg'),
      require('@/assets/images/vehicle5.jpg'),
      require('@/assets/images/vehicle6.jpg'),
    ],
    description: 'Authentic Sri Lankan tuk-tuk experience with a friendly local driver who knows all the best spots.',
    features: [
      'Local Driver',
      'City Tours',
      'Flexible Routes',
      'Affordable',
      '3 Passengers',
    ],
    ownerId: '3',
    availability: {
      from: '2025-11-25',
      to: '2025-12-31',
    },
    coordinates: {
      latitude: 6.9271,
      longitude: 79.8612,
    },
  },
  {
    id: '5',
    title: 'Mountain Bicycle',
    type: 'bicycle',
    withDriver: false,
    pricePerDay: 800,
    location: 'Ella',
    rating: 4.5,
    reviews: 15,
    images: [
      require('@/assets/images/vehicle5.jpg'),
      require('@/assets/images/vehicle6.jpg'),
      require('@/assets/images/vehicle1.jpg'),
    ],
    description: 'High-quality mountain bike perfect for exploring scenic routes around Ella and the hill country.',
    features: [
      'Helmet Included',
      'Lock Provided',
      'Well Maintained',
      'Repair Kit',
      'Trail Maps',
    ],
    ownerId: '2',
    availability: {
      from: '2025-11-25',
      to: '2025-12-31',
    },
    coordinates: {
      latitude: 6.8667,
      longitude: 81.0467,
    },
  },
  {
    id: '6',
    title: 'Toyota Land Cruiser Prado',
    type: 'suv',
    withDriver: true,
    pricePerDay: 15000,
    location: 'Colombo',
    rating: 5.0,
    reviews: 12,
    images: [
      require('@/assets/images/vehicle6.jpg'),
      require('@/assets/images/vehicle1.jpg'),
      require('@/assets/images/vehicle2.jpg'),
    ],
    description: 'Luxury SUV with professional driver. Perfect for safari tours and comfortable long-distance travel.',
    features: [
      'Professional Driver',
      'Luxury Interior',
      '4WD',
      'Air Conditioning',
      '7 Seats',
      'Safari Ready',
      'Premium Insurance',
    ],
    ownerId: '3',
    availability: {
      from: '2025-11-27',
      to: '2025-12-31',
    },
    coordinates: {
      latitude: 6.9271,
      longitude: 79.8612,
    },
  },
];

// Mock API functions
export const fetchVehicles = async (filters?: {
  type?: string;
  withDriver?: boolean;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
}): Promise<Vehicle[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  let filtered = [...mockVehicles];
  
  if (filters) {
    if (filters.type && filters.type !== 'all') {
      filtered = filtered.filter(v => v.type === filters.type);
    }
    if (filters.withDriver !== undefined) {
      filtered = filtered.filter(v => v.withDriver === filters.withDriver);
    }
    if (filters.location) {
      filtered = filtered.filter(v => 
        v.location.toLowerCase().includes(filters.location!.toLowerCase())
      );
    }
    if (filters.minPrice !== undefined) {
      filtered = filtered.filter(v => v.pricePerDay >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter(v => v.pricePerDay <= filters.maxPrice!);
    }
  }
  
  return filtered;
};

export const fetchVehicleById = async (id: string): Promise<Vehicle | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockVehicles.find(v => v.id === id) || null;
};

export const fetchOwnerById = async (id: string): Promise<Owner | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockOwners.find(o => o.id === id) || null;
};

export const vehicleTypes = [
  { value: 'all', label: 'All Vehicles' },
  { value: 'car', label: 'Cars' },
  { value: 'van', label: 'Vans' },
  { value: 'bike', label: 'Bikes' },
  { value: 'bicycle', label: 'Bicycles' },
  { value: 'tuk-tuk', label: 'Tuk-Tuks' },
  { value: 'suv', label: 'SUVs' },
  { value: 'scooter', label: 'Scooters' },
  { value: 'jeep', label: 'Jeeps' },
];

export const locations = [
  'Colombo',
  'Kandy',
  'Galle',
  'Ella',
  'Negombo',
  'Jaffna',
  'Trincomalee',
  'Nuwara Eliya',
];
