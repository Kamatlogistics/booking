
import { 
  RelocationItem, 
  ShiftingType, 
  Quote 
} from '../types';
import { 
  VEHICLES, 
  INSURANCE_RATE, 
  PACKING_COST_PER_CFT, 
  LOADING_COST_PER_CFT, 
  UNLOADING_COST_PER_CFT, 
  PROFIT_MARGIN,
  CFT_THRESHOLD
} from '../constants';

export function computeTotalCFT(items: RelocationItem[]): number {
  return items.reduce((sum, item) => sum + (item.cft * item.qty), 0);
}

export function determineShiftingType(distanceKm: number, totalCFT: number): ShiftingType {
  if (distanceKm <= 80) {
    return ShiftingType.WITHIN_CITY;
  } else {
    return totalCFT > CFT_THRESHOLD ? ShiftingType.DOMESTIC_FTL : ShiftingType.DOMESTIC_PART_LOAD;
  }
}

export function floorSurcharge(floor: number, hasLift: boolean): number {
  if (hasLift) return 0;
  return Math.max(0, floor - 2) * 700;
}

export function selectVehicle(cft: number) {
  if (cft <= 0) return null;
  const sorted = [...VEHICLES].sort((a, b) => a.cft_capacity - b.cft_capacity);
  for (const vehicle of sorted) {
    if (cft <= vehicle.cft_capacity) {
      return vehicle;
    }
  }
  return sorted[sorted.length - 1];
}

export function computeQuote(
  items: RelocationItem[],
  shiftingType: ShiftingType,
  distanceKm: number,
  pickupFloor: number,
  pickupLift: boolean,
  deliveryFloor: number,
  deliveryLift: boolean,
  goodsValue: number,
  manualCharges: number,
  discountPercent: number = 0
): Quote {
  const cft = computeTotalCFT(items);
  const vehicle = selectVehicle(cft);
  
  const rateConfig = vehicle ? vehicle.rates[shiftingType] : { base_rate: 0, per_km_rate: 0, post_1500km_rate: 65 };
  
  const { base_rate: baseRate, per_km_rate: perKmRate, post_1500km_rate: post1500KmRate } = rateConfig;
  
  const distanceCharge = distanceKm > 1500 
    ? (1500 * perKmRate) + ((distanceKm - 1500) * post1500KmRate)
    : distanceKm * perKmRate;

  const baseExtras = floorSurcharge(pickupFloor, pickupLift) + floorSurcharge(deliveryFloor, deliveryLift);
  const insurance = goodsValue * INSURANCE_RATE;
  
  const effectiveCFT = shiftingType === ShiftingType.DOMESTIC_PART_LOAD ? Math.min(cft, CFT_THRESHOLD) : cft;
  
  const packingCost = effectiveCFT * PACKING_COST_PER_CFT;
  const loadingCost = effectiveCFT * LOADING_COST_PER_CFT;
  const unloadingCost = effectiveCFT * UNLOADING_COST_PER_CFT;
  
  const extras = baseExtras + insurance + manualCharges + packingCost + loadingCost + unloadingCost;
  
  const subtotal = Math.round(baseRate + distanceCharge + extras);
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const subtotalAfterDiscount = subtotal - discountAmount;
  const profit = Math.round(subtotalAfterDiscount * PROFIT_MARGIN);
  const total = Math.round(subtotalAfterDiscount + profit);

  return {
    cft,
    amount: Math.round(baseRate),
    distanceCharge: Math.round(distanceCharge),
    extras,
    insurance,
    manualCharges,
    packingCost: Math.round(packingCost),
    loadingCost: Math.round(loadingCost),
    unloadingCost: Math.round(unloadingCost),
    subtotal,
    discount: discountPercent,
    discountAmount,
    subtotalAfterDiscount,
    profit,
    total,
    vehicle: vehicle ? vehicle.name : 'N/A'
  };
}

export function generateBookingId(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `KL-${date}-${random}`;
}
