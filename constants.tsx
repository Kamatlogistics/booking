
import { ShiftingType, Vehicle } from './types';

export const TOKEN_AMOUNT = 500;
export const INSURANCE_RATE = 0.03;
export const CFT_THRESHOLD = 400;
export const PACKING_COST_PER_CFT = 16;
export const LOADING_COST_PER_CFT = 8;
export const UNLOADING_COST_PER_CFT = 8;
export const PROFIT_MARGIN = 0.05;

export const TIME_SLOTS = ['8 AM - 10 AM', '10 AM - 12 PM', '1 PM - 4 PM'];

export const VEHICLES: Vehicle[] = [
  {
    name: 'Tata Ace',
    cft_capacity: 200,
    rates: {
      [ShiftingType.WITHIN_CITY]: { base_rate: 2000, per_km_rate: 60, post_1500km_rate: 65 },
      [ShiftingType.DOMESTIC_PART_LOAD]: { base_rate: 2500, per_km_rate: 15, post_1500km_rate: 20 },
      [ShiftingType.DOMESTIC_FTL]: { base_rate: 3000, per_km_rate: 40, post_1500km_rate: 65 }
    }
  },
  {
    name: 'Pickup',
    cft_capacity: 270,
    rates: {
      [ShiftingType.WITHIN_CITY]: { base_rate: 2500, per_km_rate: 25, post_1500km_rate: 70 },
      [ShiftingType.DOMESTIC_PART_LOAD]: { base_rate: 3000, per_km_rate: 16, post_1500km_rate: 33 },
      [ShiftingType.DOMESTIC_FTL]: { base_rate: 3500, per_km_rate: 40, post_1500km_rate: 70 }
    }
  },
  {
    name: 'Tata 407',
    cft_capacity: 410,
    rates: {
      [ShiftingType.WITHIN_CITY]: { base_rate: 3000, per_km_rate: 30, post_1500km_rate: 75 },
      [ShiftingType.DOMESTIC_PART_LOAD]: { base_rate: 3500, per_km_rate: 25, post_1500km_rate: 33 },
      [ShiftingType.DOMESTIC_FTL]: { base_rate: 4000, per_km_rate: 45, post_1500km_rate: 75 }
    }
  },
  {
    name: 'Eicher 14ft',
    cft_capacity: 560,
    rates: {
      [ShiftingType.WITHIN_CITY]: { base_rate: 2000, per_km_rate: 29, post_1500km_rate: 80 },
      [ShiftingType.DOMESTIC_PART_LOAD]: { base_rate: 4000, per_km_rate: 55, post_1500km_rate: 80 },
      [ShiftingType.DOMESTIC_FTL]: { base_rate: 4500, per_km_rate: 29, post_1500km_rate: 80 }
    }
  },
  {
    name: 'Eicher 17ft',
    cft_capacity: 710,
    rates: {
      [ShiftingType.WITHIN_CITY]: { base_rate: 4000, per_km_rate: 70, post_1500km_rate: 85 },
      [ShiftingType.DOMESTIC_PART_LOAD]: { base_rate: 4500, per_km_rate: 60, post_1500km_rate: 65 },
      [ShiftingType.DOMESTIC_FTL]: { base_rate: 5000, per_km_rate: 35, post_1500km_rate: 75 }
    }
  },
  {
    name: 'Eicher 20ft',
    cft_capacity: 1220,
    rates: {
      [ShiftingType.WITHIN_CITY]: { base_rate: 5000, per_km_rate: 80, post_1500km_rate: 90 },
      [ShiftingType.DOMESTIC_PART_LOAD]: { base_rate: 5500, per_km_rate: 70, post_1500km_rate: 97 },
      [ShiftingType.DOMESTIC_FTL]: { base_rate: 6000, per_km_rate: 38, post_1500km_rate: 116 }
    }
  },
  {
    name: 'Eicher 24ft',
    cft_capacity: 1400,
    rates: {
      [ShiftingType.WITHIN_CITY]: { base_rate: 6000, per_km_rate: 90, post_1500km_rate: 95 },
      [ShiftingType.DOMESTIC_PART_LOAD]: { base_rate: 6500, per_km_rate: 80, post_1500km_rate: 95 },
      [ShiftingType.DOMESTIC_FTL]: { base_rate: 7000, per_km_rate: 75, post_1500km_rate: 95 }
    }
  },
  {
    name: 'Eicher 32ft',
    cft_capacity: 2000,
    rates: {
      [ShiftingType.WITHIN_CITY]: { base_rate: 8000, per_km_rate: 100, post_1500km_rate: 100 },
      [ShiftingType.DOMESTIC_PART_LOAD]: { base_rate: 8500, per_km_rate: 90, post_1500km_rate: 100 },
      [ShiftingType.DOMESTIC_FTL]: { base_rate: 9000, per_km_rate: 85, post_1500km_rate: 190 }
    }
  }
];

export const PREDEFINED_ITEMS = [
  { name: 'Temple', cft: 10 }, { name: 'Three Seater Sofa', cft: 50 }, { name: 'Two Seater Sofa', cft: 35 },
  { name: 'Single Seater Sofa', cft: 25 }, { name: 'Centre Table', cft: 16 }, { name: 'LCD (32-inch)', cft: 6 },
  { name: 'LCD (48-inch)', cft: 8 }, { name: 'LCD (55-inch)', cft: 9 }, { name: 'LCD (65-inch)', cft: 11 },
  { name: 'Normal T.V.', cft: 20 }, { name: 'T.V. Trolley', cft: 11 }, { name: 'T.V. Cabinet', cft: 27 },
  { name: 'Air Condition Split', cft: 8 }, { name: 'Cooler', cft: 8 }, { name: 'Fan', cft: 3 },
  { name: 'Show Case', cft: 30 }, { name: 'Side Board', cft: 30 }, { name: 'Carpet', cft: 3 },
  { name: 'Dining Table, 4 Seater', cft: 36 }, { name: 'Dining Table, 6 Seater', cft: 54 }, { name: 'Dining Table, 8 Seater', cft: 72 },
  { name: 'Dining Chair', cft: 6 }, { name: 'Fridge (Double Door)', cft: 54 }, { name: 'Fridge', cft: 46 },
  { name: 'Bar Cabinet', cft: 34 }, { name: 'Serving Trolley', cft: 7 }, { name: 'Side Table', cft: 4 },
  { name: 'Kitchen Rack', cft: 9 }, { name: 'Gas Stove', cft: 4 }, { name: 'Wet Grinder', cft: 6 },
  { name: 'Cooking Range', cft: 14 }, { name: 'Food Processor', cft: 5 }, { name: 'Water Purifier (R.O.)', cft: 4 },
  { name: 'Swing/Jhoola', cft: 12 }, { name: 'Exercise Cycle', cft: 40 }, { name: 'Inverter', cft: 15 },
  { name: 'Batteries', cft: 10 }, { name: 'Wall Frames', cft: 8 }, { name: 'Painting', cft: 8 },
  { name: 'Steel Trunk', cft: 12 }, { name: 'Chest of Drawer', cft: 18 }, { name: 'Shoe Rack', cft: 15 },
  { name: 'Treadmill', cft: 40 }, { name: 'Music System', cft: 5 }, { name: 'Bed Roll(folding Mattress)', cft: 16 },
  { name: 'Double Bed Box', cft: 27 }, { name: 'Mattresses', cft: 40 }, { name: 'Diwan', cft: 30 },
  { name: 'Almirah Steel 3 Door', cft: 72 }, { name: 'Wooden Almirah 3 Door', cft: 72 }, { name: 'Book Shelf', cft: 19 },
  { name: 'Study Table', cft: 18 }, { name: 'Writing Table', cft: 18 }, { name: 'Chair', cft: 8 },
  { name: 'Computer Set', cft: 6 }, { name: 'Cloth Stand', cft: 4 }, { name: 'Computer Table', cft: 14 },
  { name: 'Bedside Table', cft: 6 }, { name: 'Sewing Machine', cft: 8 }, { name: 'Washing Machine', cft: 14 },
  { name: 'Geyser', cft: 9 }, { name: 'Printer', cft: 5 }, { name: 'Vacuum Cleaner', cft: 5 },
  { name: 'Handy Camera', cft: 3 }, { name: 'Exclusive Cloths (C/BOX)', cft: 5 }, { name: 'Normal Cloths (C/BOX)', cft: 5 },
  { name: 'Books (C/BOX)', cft: 5 }, { name: 'Crockery (C/BOX)', cft: 5 }, { name: 'Show Pieces (C/BOX)', cft: 5 },
  { name: 'Steel Utensils (C/BOX)', cft: 5 }, { name: 'Toys (C/BOX)', cft: 5 }, { name: 'Microwave/OTG', cft: 4 },
  { name: 'Almirah 2 Door', cft: 40 }, { name: 'Bean Bag', cft: 9 }, { name: 'Diwan Cum Bed', cft: 50 },
  { name: 'Folding Cot', cft: 18 }, { name: 'Mirror', cft: 4 }, { name: 'Gani Bag', cft: 6 },
  { name: 'Window AC', cft: 8 }, { name: 'Adjust Fan', cft: 3 }, { name: 'Suit Case', cft: 4 },
  { name: 'Bag', 'cft': 3 }, { name: 'Baby Pram/Stroller', cft: 5 }, { name: 'Iron Table', cft: 3 },
  { name: 'Corner Table', cft: 6 }, { name: 'L Type Sofa', cft: 110 }, { name: 'Guitar', cft: 6 },
  { name: 'Keyboard', cft: 5 }, { name: 'Harmonium', cft: 7 }, { name: '4 Seater Sofa', cft: 70 },
  { name: 'Cabinet', cft: 30 }, { name: 'Combed', cft: 50 }, { name: 'Cycle', cft: 20 },
  { name: 'Foot Massager', cft: 15 }, { name: 'Ladder', cft: 5 }, { name: 'Counter Table', cft: 70 },
  { name: 'Round Table', cft: 5 }, { name: 'Dressing Table', cft: 15 }, { name: 'Bench', cft: 8 },
  { name: 'Photo Frame', cft: 5 }, { name: 'Bike', cft: 150 }, { name: 'Activa', cft: 120 },
  { name: 'Single Bed', cft: 27 }
];
