import { UserRole } from '../../shared/enums/user-roles.enum';

export interface IUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  role: UserRole;
  isVerified: boolean;
  isActive: boolean;
  rating: number;
  totalReviews: number;
  totalRentals: number;
  totalEarnings: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  role: UserRole;
  isVerified: boolean;
  isActive: boolean;
  rating: number;
  totalReviews: number;
  totalRentals: number;
  totalEarnings: number;
} 