/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProductType = 'single-blade' | 'double-blade' | 'multiturn' | 'caps' | 'services';

export interface PileLengthOption {
  length: number; // in meters (e.g. 1.5, 2.0, 2.5, 3.0, etc.)
  price: number; // in Rubles
  weight: number; // in kg
  loadCapacity: number; // in tons (bearing capacity: несущая способность)
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  type: ProductType;
  diameter: number; // in mm (e.g. 57, 76, 89, 108, 133, 159)
  bladeDiameter: number | null; // in mm (e.g. 200, 250, 300, 350, null for caps/services)
  wallThickness: number; // in mm
  description: string;
  features: string[];
  lengths?: PileLengthOption[]; // Only for piles
  price?: number; // For caps and services
  weight?: number; // For caps and services
  unit: string; // e.g., 'шт.', 'м.п.', 'услуга'
}

export interface CartItem {
  product: Product;
  selectedLength?: number; // only for piles
  selectedPrice: number;
  quantity: number;
}

export interface CalculatorParams {
  buildingType: string; // e.g., 'frame-house', 'block-house', 'gazebo', 'fence', 'bathhouse'
  width: number; // in meters
  length: number; // in meters
  floors: number; // e.g. 1, 1.5, 2
  soilType: string; // e.g. 'sand', 'clay', 'peat', 'loam'
  pileDiameter: number; // in mm, e.g. 89, 108, 133
  pileLength: number; // in meters, e.g. 2.5, 3.0, 3.5
  grillageType: string; // 'none' | 'wood' | 'metal-channel' | 'metal-i-beam'
  addInstallation: boolean;
}

export interface CalculatorResult {
  pilesRequired: number;
  pileModelId: string;
  pileName: string;
  pilePrice: number;
  pilesTotalCost: number;
  capsRequired: number;
  capsTotalCost: number;
  installationCost: number;
  grillageCost: number;
  totalCost: number;
  bearingCapacityTotal: number; // total load supported
  estimatedWeightOfBuilding: number; // calculated load
}

export interface OrderDetails {
  id: string;
  items: CartItem[];
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryAddress: string;
  deliveryType: 'delivery' | 'self' | 'turnkey';
  paymentType: 'cash' | 'invoice';
  needInstallation: boolean;
  totalCost: number;
  date: string;
  status: 'pending' | 'success';
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  date: string;
  rating: number;
  text: string;
  buildingType: string;
}
