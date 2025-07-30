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
  userType: 'owner' | 'renter';
  isVerified: boolean;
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
  userType: 'owner' | 'renter';
  isVerified: boolean;
  rating: number;
  totalReviews: number;
  totalRentals: number;
  totalEarnings: number;
} 