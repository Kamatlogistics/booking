
export enum ShiftingType {
  WITHIN_CITY = 'Within City',
  DOMESTIC_PART_LOAD = 'Domestic Part Load',
  DOMESTIC_FTL = 'Domestic Full Truck Load'
}

export enum BookingStatus {
  PENDING = 'Pending',
  IN_TRANSIT = 'In Transit',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled',
  FULLY_PAID = 'Fully Paid'
}

export interface RelocationItem {
  name: string;
  cft: number;
  qty: number;
}

export interface VehicleRate {
  base_rate: number;
  per_km_rate: number;
  post_1500km_rate: number;
}

export interface Vehicle {
  name: string;
  cft_capacity: number;
  rates: {
    [key in ShiftingType]: VehicleRate;
  };
}

export interface Quote {
  cft: number;
  amount: number;
  distanceCharge: number;
  extras: number;
  insurance: number;
  manualCharges: number;
  packingCost: number;
  loadingCost: number;
  unloadingCost: number;
  subtotal: number;
  discount: number;
  discountAmount: number;
  subtotalAfterDiscount: number;
  profit: number;
  total: number;
  vehicle: string;
}

export interface Booking {
  id: string;
  clientName: string;
  clientMobile: string;
  clientEmail: string;
  pickupAddress: string;
  pickupFloor: number;
  pickupLift: boolean;
  deliveryAddress: string;
  deliveryFloor: number;
  deliveryLift: boolean;
  shiftingType: ShiftingType;
  distanceKm: number;
  shiftingDate: string;
  timeSlot: string;
  goodsValue: number;
  manualCharges: number;
  discount: number;
  tokenPaid: boolean;
  balancePaid: boolean;
  supervisor: string;
  supervisorMobile: string;
  team: string;
  items: RelocationItem[];
  quote: Quote;
  status: BookingStatus;
  supervisorNotes: string;
  timestamp: string;
}

export interface Supervisor {
  mobile: string;
  name: string;
  token: string;
}
