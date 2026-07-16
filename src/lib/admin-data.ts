export type UserStatus = 'active' | 'blocked';
export type DriverStatus = 'pending' | 'approved' | 'suspended' | 'rejected';
export type RideStatus = 'pending' | 'accepted' | 'ongoing' | 'completed' | 'cancelled';
export type PaymentStatus = 'awaiting_payment' | 'rider_marked_paid' | 'payment_confirmed' | 'payment_disputed';
export type ComplaintStatus = 'open' | 'in_review' | 'resolved' | 'escalated';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: UserStatus;
  totalRides: number;
  complaints: number;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  vehicle: string;
  licenseStatus: 'verified' | 'pending';
  approvalStatus: DriverStatus;
  rating: number;
  completedRides: number;
}

export interface Ride {
  id: string;
  riderName: string;
  driverName: string;
  pickup: string;
  drop: string;
  fare: number;
  rideStatus: RideStatus;
  paymentStatus: PaymentStatus;
  date: string;
}

export interface Payment {
  id: string;
  rideId: string;
  rider: string;
  driver: string;
  amount: number;
  method: 'cash' | 'online_direct' | 'other';
  status: PaymentStatus;
  date: string;
}

export interface Complaint {
  id: string;
  submittedBy: string;
  against: string;
  type: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: ComplaintStatus;
  date: string;
}

export const users: User[] = [
  { id: 'U001', name: 'Ava James', email: 'ava@example.com', phone: '555-1111', status: 'active', totalRides: 21, complaints: 0 },
  { id: 'U002', name: 'Liam Scott', email: 'liam@example.com', phone: '555-1112', status: 'blocked', totalRides: 6, complaints: 2 },
  { id: 'U003', name: 'Mia Brown', email: 'mia@example.com', phone: '555-1113', status: 'active', totalRides: 13, complaints: 1 },
];

export const drivers: Driver[] = [
  { id: 'D001', name: 'Noah Lee', phone: '555-2211', vehicle: 'Toyota Camry', licenseStatus: 'verified', approvalStatus: 'approved', rating: 4.8, completedRides: 111 },
  { id: 'D002', name: 'Emma Green', phone: '555-2212', vehicle: 'Honda Civic', licenseStatus: 'pending', approvalStatus: 'pending', rating: 4.3, completedRides: 43 },
  { id: 'D003', name: 'Sophia Hall', phone: '555-2213', vehicle: 'Tesla Model 3', licenseStatus: 'verified', approvalStatus: 'suspended', rating: 3.7, completedRides: 81 },
];

export const rides: Ride[] = [
  { id: 'R001', riderName: 'Ava James', driverName: 'Noah Lee', pickup: 'FAU Campus', drop: 'Boca Center', fare: 12, rideStatus: 'completed', paymentStatus: 'payment_confirmed', date: '2026-03-14 10:00' },
  { id: 'R002', riderName: 'Mia Brown', driverName: 'Emma Green', pickup: 'Mizner Park', drop: 'Town Center', fare: 18, rideStatus: 'ongoing', paymentStatus: 'awaiting_payment', date: '2026-03-14 12:30' },
  { id: 'R003', riderName: 'Liam Scott', driverName: 'Sophia Hall', pickup: 'Downtown', drop: 'Beach', fare: 15, rideStatus: 'cancelled', paymentStatus: 'payment_disputed', date: '2026-03-13 20:15' },
];

export const payments: Payment[] = [
  { id: 'P001', rideId: 'R001', rider: 'Ava James', driver: 'Noah Lee', amount: 12, method: 'cash', status: 'payment_confirmed', date: '2026-03-14 10:20' },
  { id: 'P002', rideId: 'R003', rider: 'Liam Scott', driver: 'Sophia Hall', amount: 15, method: 'online_direct', status: 'payment_disputed', date: '2026-03-13 20:45' },
];

export const complaints: Complaint[] = [
  { id: 'C001', submittedBy: 'Mia Brown', against: 'Driver D003', type: 'Driver behavior', description: 'Driver was late and rude.', priority: 'high', status: 'open', date: '2026-03-14 11:10' },
  { id: 'C002', submittedBy: 'Noah Lee', against: 'User U002', type: 'Payment issue', description: 'Rider marked paid but cash not received.', priority: 'critical', status: 'in_review', date: '2026-03-13 20:50' },
];

export const aiRecommendations = [
  {
    id: 'AI001',
    title: 'Improve booking flow',
    issue: 'Ride cancellations increased near downtown.',
    evidence: 'Cancelled rides rose by 18% in the last 7 days.',
    suggestion: 'Simplify pickup selection and show better ETA before confirmation.',
    confidence: 'High',
  },
];

export const aiAlerts = [
  'High-priority complaint detected.',
  'Driver D003 has a low rating trend.',
  'Payment disputes increased this week.',
];

