
export enum ItemCategory {
  CCDC = 'CCDC',
  CONSUMABLE = 'Tiêu hao',
  EQUIPMENT = 'Thiết thiết bị lớn',
  PPE = 'Bảo hộ lao động'
}

export enum RequestStatus {
  PENDING = 'Chờ duyệt',
  APPROVED = 'Đã duyệt',
  PURCHASED = 'Đã mua',
  REJECTED = 'Từ chối'
}

export enum StaffBlock {
  OPERATIONS = 'Vận hành',
  SUPPORT = 'Hỗ trợ',
  SALES = 'Thương mại',
  MANAGEMENT = 'Điều hành'
}

export enum UserRole {
  ADMIN = 'ADMIN',
  STOREKEEPER = 'STOREKEEPER',
  DRIVER = 'DRIVER'
}

export interface UserAccount {
  username: string;
  name: string;
  role: UserRole;
  password?: string;
  staffId: string;
  vehiclePlate?: string;
}

export interface StockHistoryEntry {
  id: string;
  date: string;
  type: 'IN' | 'OUT' | 'ADJUST';
  quantity: number;
  balanceAfter: number;
  note: string;
  operator: string;
}

export interface RequestHistoryEntry {
  status: RequestStatus;
  date: string;
  note: string;
  actor: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: ItemCategory;
  unit: string;
  minStock: number;
  currentStock: number;
  status: 'Sẵn sàng' | 'Bảo trì' | 'Hết hàng';
  responsibleDept: string;
  location?: string; // Vị trí ô kệ
  supplier?: string; // Nhà cung cấp
  price?: number;    // Đơn giá gần nhất
  history?: StockHistoryEntry[];
}

export interface ProcurementRequest {
  id: string;
  requesterId: string;
  requesterName: string;
  itemId: string;
  itemName: string;
  quantity: number;
  purpose: string;
  evidenceUrl?: string;
  status: RequestStatus;
  createdAt: string;
  estimatedCost?: number;
  history: RequestHistoryEntry[];
}

export interface MaintenanceRecord {
  id: string;
  assetId: string;
  assetName: string;
  lastService: string;
  cycleDays: number;
  nextService: string;
  technicianNote: string;
  safetyCheck: boolean;
}

export interface Staff {
  id: string;
  name: string;
  block: StaffBlock;
  department: string;
  joinDate: string;
  quota: {
    [itemCode: string]: {
      lastIssued: string;
      limitPerYear: number;
    }
  }
}
