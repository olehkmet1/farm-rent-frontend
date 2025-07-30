export interface IBooking {
  id: string;
  equipmentId: string;
  renterId: string;
  ownerId: string;
  startDate: Date;
  endDate: Date;
  totalHours?: number;
  totalDays?: number;
  totalWeeks?: number;
  totalMonths?: number;
  rateType: 'hourly' | 'daily' | 'weekly' | 'monthly';
  rateAmount: number;
  totalAmount: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  equipment?: IEquipment;
  renter?: IUser;
  owner?: IUser;
}

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  DISPUTED = 'disputed'
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  REFUNDED = 'refunded',
  FAILED = 'failed'
}

export interface IEquipment {
  id: string;
  title: string;
  images: string[];
}

export interface IUser {
  id: string;
  firstName: string;
  lastName: string;
} 