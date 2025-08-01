import { EquipmentType } from '../../shared/enums/equipment-types.enum';

export interface IEquipment {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  equipmentType: EquipmentType;
  category: EquipmentCategory;
  subcategory: string;
  brand: string;
  model: string;
  year: number;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  hourlyRate: number;
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  location: {
    latitude: number;
    longitude: number;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
  images: string[];
  specifications: Record<string, any>;
  isAvailable: boolean;
  isVerified: boolean;
  rating: number;
  totalReviews: number;
  totalRentals: number;
  createdAt: Date;
  updatedAt: Date;
  owner?: IUser;
}

export enum EquipmentCategory {
  TRACTORS = 'tractors',
  HARVESTERS = 'harvesters',
  PLANTING_EQUIPMENT = 'planting_equipment',
  IRRIGATION = 'irrigation',
  LIVESTOCK_EQUIPMENT = 'livestock_equipment',
  TOOLS = 'tools',
  OTHER = 'other'
}

export interface IUser {
  id: string;
  firstName: string;
  lastName: string;
  rating: number;
  totalReviews: number;
} 