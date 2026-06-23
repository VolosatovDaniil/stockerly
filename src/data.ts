import type {
  InventoryItem,
  Order,
  SKUItem,
  UserRecord,
  AuditLogEntry,
  Invoice,
  FacilityNode,
  ActivityEntry,
} from './types';

// ─── Facility Network ──────────────────────────────────────
export const facilities: FacilityNode[] = [
  { id: 'f1', name: "Chicago O'Hare Hub", code: 'ORD', lat: 41.98, lng: -87.9, status: 'operational', utilization: 82 },
  { id: 'f2', name: 'Dallas Fort Worth Hub', code: 'DFW', lat: 32.9, lng: -97.04, status: 'warning', utilization: 91 },
  { id: 'f3', name: 'Newark Liberty Hub', code: 'EWR', lat: 40.69, lng: -74.17, status: 'critical', utilization: 67 },
  { id: 'f4', name: 'Los Angeles Hub', code: 'LAX', lat: 33.94, lng: -118.41, status: 'operational', utilization: 74 },
  { id: 'f5', name: 'Atlanta Metro Hub', code: 'ATL', lat: 33.64, lng: -84.43, status: 'operational', utilization: 79 },
];

// ─── Activity Ledger ───────────────────────────────────────
export const activityLog: ActivityEntry[] = [
  { id: 'a1', timestamp: '2026-06-23T14:32:00Z', action: 'Inbound PO #IN-20489 received — 240 units verified', user: 'M. Rodriguez', facility: 'ORD', priority: 'high' },
  { id: 'a2', timestamp: '2026-06-23T14:28:00Z', action: 'FEFO violation detected on Lot #LT-8834 — quarantine initiated', user: 'System', facility: 'DFW', priority: 'high' },
  { id: 'a3', timestamp: '2026-06-23T14:25:00Z', action: 'Outbound SO #SO-10233 shipped — 18 pallets via FedEx Freight', user: 'K. Patel', facility: 'EWR', priority: 'medium' },
  { id: 'a4', timestamp: '2026-06-23T14:20:00Z', action: 'Temperature excursion alert — Cold Zone B2 at 42°F (threshold: 38°F)', user: 'IoT Sensor', facility: 'DFW', priority: 'high' },
  { id: 'a5', timestamp: '2026-06-23T14:15:00Z', action: 'Cycle count completed — Zone A, 0 discrepancies', user: 'J. Williams', facility: 'ORD', priority: 'low' },
  { id: 'a6', timestamp: '2026-06-23T14:10:00Z', action: 'New B2B tenant onboarded — NovaPharma Inc.', user: 'Admin', facility: 'ALL', priority: 'medium' },
  { id: 'a7', timestamp: '2026-06-23T14:05:00Z', action: 'Dock appointment #DA-5521 confirmed — Gate 7, 15:30 EST', user: 'L. Chen', facility: 'EWR', priority: 'low' },
  { id: 'a8', timestamp: '2026-06-23T14:00:00Z', action: 'SKU #SKU-00412 reclassified — moved from Dry to Cold storage', user: 'A. Thompson', facility: 'ORD', priority: 'medium' },
];

// ─── Inventory Data ────────────────────────────────────────
export const inventoryItems: InventoryItem[] = [
  { id: 'inv1', sku: 'SKU-00412', upc: '012345678901', lotNumber: 'LT-8834', expirationDate: '2026-07-15', owner: 'NovaPharma Inc.', ownerId: 'tenant-001', storageZone: 'Cold', quantity: 1200, status: 'Available', productName: 'Insulin Vials 10mL' },
  { id: 'inv2', sku: 'SKU-00718', upc: '012345678902', lotNumber: 'LT-9201', expirationDate: '2026-07-02', owner: 'NovaPharma Inc.', ownerId: 'tenant-001', storageZone: 'Cold', quantity: 340, status: 'Quarantine', productName: 'Epinephrine Auto-Injectors' },
  { id: 'inv3', sku: 'SKU-01055', upc: '098765432100', lotNumber: 'LT-7712', expirationDate: '2027-01-30', owner: 'MedLine Logistics', ownerId: 'tenant-002', storageZone: 'Dry', quantity: 8500, status: 'Available', productName: 'Surgical Gloves (L)' },
  { id: 'inv4', sku: 'SKU-01056', upc: '098765432101', lotNumber: 'LT-7713', expirationDate: '2027-02-15', owner: 'MedLine Logistics', ownerId: 'tenant-002', storageZone: 'Dry', quantity: 6200, status: 'Available', productName: 'Surgical Masks N95' },
  { id: 'inv5', sku: 'SKU-00891', upc: '567890123456', lotNumber: 'LT-6543', expirationDate: '2026-06-28', owner: 'FreshDirect Foods', ownerId: 'tenant-003', storageZone: 'Frozen', quantity: 4100, status: 'Hold', productName: 'Frozen Salmon Fillets 8oz' },
  { id: 'inv6', sku: 'SKU-00892', upc: '567890123457', lotNumber: 'LT-6544', expirationDate: '2026-08-20', owner: 'FreshDirect Foods', ownerId: 'tenant-003', storageZone: 'Frozen', quantity: 2800, status: 'Available', productName: 'Frozen Chicken Breast 1lb' },
  { id: 'inv7', sku: 'SKU-02100', upc: '234567890123', lotNumber: 'LT-5501', expirationDate: '2026-06-25', owner: 'BioTech Solutions', ownerId: 'tenant-004', storageZone: 'Cold', quantity: 150, status: 'Available', productName: 'Lab Reagent Kit A' },
  { id: 'inv8', sku: 'SKU-02101', upc: '234567890124', lotNumber: 'LT-5502', expirationDate: '2026-09-10', owner: 'BioTech Solutions', ownerId: 'tenant-004', storageZone: 'Cold', quantity: 420, status: 'Available', productName: 'PCR Test Strips (100pk)' },
  { id: 'inv9', sku: 'SKU-03300', upc: '345678901234', lotNumber: 'LT-4410', expirationDate: '2026-07-01', owner: 'NovaPharma Inc.', ownerId: 'tenant-001', storageZone: 'Cold', quantity: 780, status: 'Scrapped', productName: 'Vaccine Batch mRNA-7' },
  { id: 'inv10', sku: 'SKU-00500', upc: '456789012345', lotNumber: 'LT-3320', expirationDate: '2027-06-30', owner: 'MedLine Logistics', ownerId: 'tenant-002', storageZone: 'Dry', quantity: 15000, status: 'Available', productName: 'Bandage Rolls 4"' },
  { id: 'inv11', sku: 'SKU-04100', upc: '678901234567', lotNumber: 'LT-2201', expirationDate: '2026-07-08', owner: 'FreshDirect Foods', ownerId: 'tenant-003', storageZone: 'Cold', quantity: 920, status: 'Available', productName: 'Organic Whole Milk 1gal' },
  { id: 'inv12', sku: 'SKU-04101', upc: '678901234568', lotNumber: 'LT-2202', expirationDate: '2026-06-30', owner: 'BioTech Solutions', ownerId: 'tenant-004', storageZone: 'Frozen', quantity: 60, status: 'Quarantine', productName: 'Cryogenic Sample Vials' },
];

// ─── Orders ────────────────────────────────────────────────
export const orders: Order[] = [
  { id: 'o1', type: 'PO', orderNumber: 'PO-20489', client: 'NovaPharma Inc.', status: 'Received', createdDate: '2026-06-20', expectedDate: '2026-06-23', lineItems: 4, totalUnits: 2400, facility: 'ORD' },
  { id: 'o2', type: 'PO', orderNumber: 'PO-20490', client: 'MedLine Logistics', status: 'In Transit', createdDate: '2026-06-21', expectedDate: '2026-06-25', lineItems: 8, totalUnits: 12000, facility: 'DFW' },
  { id: 'o3', type: 'PO', orderNumber: 'PO-20491', client: 'FreshDirect Foods', status: 'Confirmed', createdDate: '2026-06-22', expectedDate: '2026-06-27', lineItems: 3, totalUnits: 6800, facility: 'EWR' },
  { id: 'o4', type: 'SO', orderNumber: 'SO-10233', client: 'NovaPharma Inc.', status: 'Shipped', createdDate: '2026-06-19', expectedDate: '2026-06-23', lineItems: 2, totalUnits: 800, facility: 'EWR' },
  { id: 'o5', type: 'SO', orderNumber: 'SO-10234', client: 'BioTech Solutions', status: 'Confirmed', createdDate: '2026-06-22', expectedDate: '2026-06-28', lineItems: 5, totalUnits: 1500, facility: 'ORD' },
  { id: 'o6', type: 'SO', orderNumber: 'SO-10235', client: 'FreshDirect Foods', status: 'Draft', createdDate: '2026-06-23', expectedDate: '2026-06-30', lineItems: 6, totalUnits: 3200, facility: 'DFW' },
  { id: 'o7', type: 'PO', orderNumber: 'PO-20492', client: 'BioTech Solutions', status: 'Draft', createdDate: '2026-06-23', expectedDate: '2026-06-29', lineItems: 2, totalUnits: 500, facility: 'ORD' },
  { id: 'o8', type: 'SO', orderNumber: 'SO-10236', client: 'MedLine Logistics', status: 'In Transit', createdDate: '2026-06-21', expectedDate: '2026-06-24', lineItems: 10, totalUnits: 22000, facility: 'ATL' },
];

// ─── SKU Catalog ───────────────────────────────────────────
export const skuCatalog: SKUItem[] = [
  { id: 's1', internalSku: 'SKU-00412', upc: '012345678901', category: 'Pharmaceuticals', productName: 'Insulin Vials 10mL', dimensionsInches: '3.2" x 3.2" x 5.8"', weightLbs: 0.45, tempRequirement: '2-8°C (Cold)' },
  { id: 's2', internalSku: 'SKU-00718', upc: '012345678902', category: 'Pharmaceuticals', productName: 'Epinephrine Auto-Injectors', dimensionsInches: '6.5" x 2.1" x 1.8"', weightLbs: 0.32, tempRequirement: '15-25°C (Dry)' },
  { id: 's3', internalSku: 'SKU-01055', upc: '098765432100', category: 'Medical Supplies', productName: 'Surgical Gloves (L)', dimensionsInches: '11.2" x 8.4" x 9.6"', weightLbs: 2.8, tempRequirement: '15-25°C (Dry)' },
  { id: 's4', internalSku: 'SKU-01056', upc: '098765432101', category: 'Medical Supplies', productName: 'Surgical Masks N95', dimensionsInches: '12.0" x 10.0" x 8.0"', weightLbs: 1.5, tempRequirement: '15-25°C (Dry)' },
  { id: 's5', internalSku: 'SKU-00891', upc: '567890123456', category: 'Frozen Foods', productName: 'Frozen Salmon Fillets 8oz', dimensionsInches: '8.0" x 5.5" x 2.2"', weightLbs: 0.55, tempRequirement: '-18°C (Frozen)' },
  { id: 's6', internalSku: 'SKU-00892', upc: '567890123457', category: 'Frozen Foods', productName: 'Frozen Chicken Breast 1lb', dimensionsInches: '9.0" x 6.0" x 3.0"', weightLbs: 1.05, tempRequirement: '-18°C (Frozen)' },
  { id: 's7', internalSku: 'SKU-02100', upc: '234567890123', category: 'Lab Equipment', productName: 'Lab Reagent Kit A', dimensionsInches: '14.0" x 10.0" x 6.0"', weightLbs: 4.2, tempRequirement: '2-8°C (Cold)' },
  { id: 's8', internalSku: 'SKU-02101', upc: '234567890124', category: 'Lab Equipment', productName: 'PCR Test Strips (100pk)', dimensionsInches: '6.0" x 4.0" x 2.0"', weightLbs: 0.35, tempRequirement: '2-8°C (Cold)' },
  { id: 's9', internalSku: 'SKU-03300', upc: '345678901234', category: 'Pharmaceuticals', productName: 'Vaccine Batch mRNA-7', dimensionsInches: '10.0" x 10.0" x 8.0"', weightLbs: 3.6, tempRequirement: '-70°C (Ultra-Cold)' },
  { id: 's10', internalSku: 'SKU-00500', upc: '456789012345', category: 'Medical Supplies', productName: 'Bandage Rolls 4"', dimensionsInches: '4.5" x 4.5" x 4.0"', weightLbs: 0.25, tempRequirement: '15-25°C (Dry)' },
  { id: 's11', internalSku: 'SKU-04100', upc: '678901234567', category: 'Dairy', productName: 'Organic Whole Milk 1gal', dimensionsInches: '6.0" x 6.0" x 10.5"', weightLbs: 8.6, tempRequirement: '2-8°C (Cold)' },
  { id: 's12', internalSku: 'SKU-04101', upc: '678901234568', category: 'Lab Equipment', productName: 'Cryogenic Sample Vials', dimensionsInches: '3.0" x 3.0" x 12.0"', weightLbs: 1.1, tempRequirement: '-196°C (Cryo)' },
];

// ─── Users ─────────────────────────────────────────────────
export const users: UserRecord[] = [
  { id: 'u1', name: 'Sarah Mitchell', email: 's.mitchell@stockerly.io', role: 'SUPER_ADMIN', status: 'Active', lastLogin: '2026-06-23T14:30:00Z' },
  { id: 'u2', name: 'James Thornton', email: 'j.thornton@stockerly.io', role: 'FACILITY_MANAGER', status: 'Active', lastLogin: '2026-06-23T13:45:00Z' },
  { id: 'u3', name: 'Priya Kapoor', email: 'p.kapoor@novapharma.com', role: 'B2B_MERCHANT', status: 'Active', lastLogin: '2026-06-23T12:00:00Z' },
  { id: 'u4', name: 'Marcus Rodriguez', email: 'm.rodriguez@stockerly.io', role: 'WORKER', status: 'Active', lastLogin: '2026-06-23T14:32:00Z' },
  { id: 'u5', name: 'Lin Chen', email: 'l.chen@stockerly.io', role: 'WORKER', status: 'Active', lastLogin: '2026-06-23T14:05:00Z' },
  { id: 'u6', name: 'Alex Thompson', email: 'a.thompson@stockerly.io', role: 'FACILITY_MANAGER', status: 'Active', lastLogin: '2026-06-23T14:00:00Z' },
  { id: 'u7', name: 'Emily Watson', email: 'e.watson@medline.com', role: 'B2B_MERCHANT', status: 'Invited', lastLogin: '—' },
  { id: 'u8', name: 'David Park', email: 'd.park@biotech-sol.com', role: 'B2B_MERCHANT', status: 'Active', lastLogin: '2026-06-22T16:20:00Z' },
];

// ─── Audit Log ─────────────────────────────────────────────
export const auditLog: AuditLogEntry[] = [
  { id: 'al1', timestamp: '2026-06-23T14:32:15Z', action: 'INVENTORY.RECEIVE', targetUser: 'm.rodriguez@stockerly.io', resourceId: 'PO-20489', ipAddress: '10.0.42.105', wormStatus: 'Sealed' },
  { id: 'al2', timestamp: '2026-06-23T14:28:03Z', action: 'INVENTORY.QUARANTINE', targetUser: 'system@stockerly.io', resourceId: 'LT-8834', ipAddress: '10.0.42.1', wormStatus: 'Sealed' },
  { id: 'al3', timestamp: '2026-06-23T14:25:44Z', action: 'ORDER.SHIP', targetUser: 'k.patel@stockerly.io', resourceId: 'SO-10233', ipAddress: '10.0.71.22', wormStatus: 'Sealed' },
  { id: 'al4', timestamp: '2026-06-23T14:20:11Z', action: 'SENSOR.ALERT', targetUser: 'iot-gateway@stockerly.io', resourceId: 'ZONE-B2-DFW', ipAddress: '10.0.50.8', wormStatus: 'Sealed' },
  { id: 'al5', timestamp: '2026-06-23T14:15:30Z', action: 'CYCLE_COUNT.COMPLETE', targetUser: 'j.williams@stockerly.io', resourceId: 'ZONE-A-ORD', ipAddress: '10.0.42.88', wormStatus: 'Sealed' },
  { id: 'al6', timestamp: '2026-06-23T14:10:02Z', action: 'TENANT.CREATE', targetUser: 'admin@stockerly.io', resourceId: 'tenant-005', ipAddress: '172.16.0.1', wormStatus: 'Sealed' },
  { id: 'al7', timestamp: '2026-06-23T14:05:18Z', action: 'DOCK.CONFIRM', targetUser: 'l.chen@stockerly.io', resourceId: 'DA-5521', ipAddress: '10.0.71.15', wormStatus: 'Sealed' },
  { id: 'al8', timestamp: '2026-06-23T14:00:45Z', action: 'SKU.RECLASSIFY', targetUser: 'a.thompson@stockerly.io', resourceId: 'SKU-00412', ipAddress: '10.0.42.92', wormStatus: 'Sealed' },
  { id: 'al9', timestamp: '2026-06-23T13:55:00Z', action: 'AUTH.LOGIN', targetUser: 'p.kapoor@novapharma.com', resourceId: 'SESSION-88231', ipAddress: '203.0.113.42', wormStatus: 'Sealed' },
  { id: 'al10', timestamp: '2026-06-23T13:50:22Z', action: 'ROLE.ASSIGN', targetUser: 'admin@stockerly.io', resourceId: 'u7', ipAddress: '172.16.0.1', wormStatus: 'Pending' },
];

// ─── Invoices ──────────────────────────────────────────────
export const invoices: Invoice[] = [
  { id: 'i1', invoiceNumber: 'INV-2026-0623', date: '2026-06-01', amount: 14550, status: 'Pending', description: 'Enterprise 3PL Tier — Monthly Subscription' },
  { id: 'i2', invoiceNumber: 'INV-2026-0522', date: '2026-05-01', amount: 14550, status: 'Paid', description: 'Enterprise 3PL Tier — Monthly Subscription' },
  { id: 'i3', invoiceNumber: 'INV-2026-0421', date: '2026-04-01', amount: 13200, status: 'Paid', description: 'Enterprise 3PL Tier — Monthly Subscription' },
  { id: 'i4', invoiceNumber: 'INV-2026-0320', date: '2026-03-01', amount: 13200, status: 'Paid', description: 'Enterprise 3PL Tier — Monthly Subscription' },
  { id: 'i5', invoiceNumber: 'INV-2026-0219', date: '2026-02-01', amount: 13200, status: 'Paid', description: 'Enterprise 3PL Tier — Monthly Subscription' },
  { id: 'i6', invoiceNumber: 'INV-2026-0118', date: '2026-01-01', amount: 11800, status: 'Paid', description: 'Enterprise 3PL Tier — Monthly Subscription' },
];

// ─── Pallet Allocation Chart Data ──────────────────────────
export const palletAllocationData = [
  { month: 'Jan', pallets: 1820 },
  { month: 'Feb', pallets: 1950 },
  { month: 'Mar', pallets: 2100 },
  { month: 'Apr', pallets: 2280 },
  { month: 'May', pallets: 2420 },
  { month: 'Jun', pallets: 2580 },
];
