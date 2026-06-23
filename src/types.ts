// ─── Role & Auth Types ─────────────────────────────────────
export type UserRole = 'SUPER_ADMIN' | 'FACILITY_MANAGER' | 'B2B_MERCHANT' | 'WORKER';

export type ScreenId =
  | 'auth'
  | 'dashboard'
  | 'inventory'
  | 'orders'
  | 'sku-catalog'
  | 'admin'
  | 'billing'
  | 'worker-terminal';

export interface AppState {
  currentUserRole: UserRole;
  currentScreen: ScreenId;
  mfaVerified: boolean;
  isNewOrderOpen: boolean;
}

// ─── Data Model Types ──────────────────────────────────────
export type StorageZone = 'Dry' | 'Cold' | 'Frozen';
export type LotStatus = 'Available' | 'Quarantine' | 'Hold' | 'Scrapped';
export type OrderType = 'PO' | 'SO';
export type OrderStatus = 'Draft' | 'Confirmed' | 'In Transit' | 'Received' | 'Shipped' | 'Cancelled';

export interface InventoryItem {
  id: string;
  sku: string;
  upc: string;
  lotNumber: string;
  expirationDate: string;
  owner: string;
  ownerId: string;
  storageZone: StorageZone;
  quantity: number;
  status: LotStatus;
  productName: string;
}

export interface Order {
  id: string;
  type: OrderType;
  orderNumber: string;
  client: string;
  status: OrderStatus;
  createdDate: string;
  expectedDate: string;
  lineItems: number;
  totalUnits: number;
  facility: string;
}

export interface SKUItem {
  id: string;
  internalSku: string;
  upc: string;
  category: string;
  productName: string;
  dimensionsInches: string;
  weightLbs: number;
  tempRequirement: string;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Invited' | 'Suspended';
  lastLogin: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  targetUser: string;
  resourceId: string;
  ipAddress: string;
  wormStatus: 'Sealed' | 'Pending';
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  description: string;
}

export interface FacilityNode {
  id: string;
  name: string;
  code: string;
  lat: number;
  lng: number;
  status: 'operational' | 'warning' | 'critical';
  utilization: number;
}

export interface ActivityEntry {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  facility: string;
  priority: 'high' | 'medium' | 'low';
}
