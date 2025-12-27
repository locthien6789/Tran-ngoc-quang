
import { InventoryItem, ItemCategory, ProcurementRequest, RequestStatus, Staff, StaffBlock, MaintenanceRecord, UserAccount, UserRole } from './types';

export const USER_ACCOUNTS: UserAccount[] = [
  {
    username: 'admin',
    password: '123456',
    name: 'Quản trị viên (Admin)',
    role: UserRole.ADMIN,
    staffId: 'LT-001'
  },
  {
    username: '0911614444',
    password: '123456',
    name: 'Anh Quang (51D96997)',
    role: UserRole.DRIVER,
    staffId: 'LT-012',
    vehiclePlate: '51D-969.97'
  },
  {
    username: '0979891929',
    password: '123456',
    name: 'Thủ kho Lộc Thiên',
    role: UserRole.STOREKEEPER,
    staffId: 'LT-K01'
  }
];

export const INITIAL_STAFF: Staff[] = [
  {
    id: 'LT-001',
    name: 'Ban Điều Hành',
    block: StaffBlock.MANAGEMENT,
    department: 'Ban Điều Hành',
    joinDate: '2020-01-01',
    quota: {}
  },
  {
    id: 'LT-012',
    name: 'Anh Quang',
    block: StaffBlock.OPERATIONS,
    department: 'Vận tải',
    joinDate: '2023-05-15',
    quota: {
      'GIÀY-BHLĐ': { lastIssued: '2024-02-10', limitPerYear: 2 },
      'ĐỒNG-PHỤC': { lastIssued: '2023-12-01', limitPerYear: 2 }
    }
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  { 
    id: 'PUMP-01', 
    name: 'Máy bơm hóa chất Axit HCl', 
    category: ItemCategory.EQUIPMENT, 
    unit: 'Cái', 
    minStock: 2, 
    currentStock: 5, 
    status: 'Sẵn sàng', 
    responsibleDept: 'Vận tải',
    location: 'Khu A-Ô 01',
    supplier: 'Cơ khí Toàn Phát',
    history: [
      { id: 'H1', date: '2024-03-01', type: 'IN', quantity: 2, balanceAfter: 5, note: 'Nhập kho máy mới', operator: 'Thủ kho' },
      { id: 'H2', date: '2024-02-15', type: 'OUT', quantity: 1, balanceAfter: 3, note: 'Xuất dùng đội xe bồn 1', operator: 'Thủ kho' }
    ]
  },
  { 
    id: 'PPE-01', 
    name: 'Găng tay chống axit nồng độ cao', 
    category: ItemCategory.PPE, 
    unit: 'Đôi', 
    minStock: 20, 
    currentStock: 15, 
    status: 'Sẵn sàng', 
    responsibleDept: 'Kho',
    location: 'Tủ B-05',
    supplier: 'BHLĐ Kim Sơn',
    history: [
      { id: 'H3', date: '2024-03-10', type: 'OUT', quantity: 5, balanceAfter: 15, note: 'Cấp phát định kỳ quý 1', operator: 'Thủ kho' }
    ]
  },
  { id: 'UNIF-01', name: 'Đồng phục Lộc Thiên', category: ItemCategory.PPE, unit: 'Bộ', minStock: 10, currentStock: 25, status: 'Sẵn sàng', responsibleDept: 'HCNS', location: 'Tủ C-01', history: [] },
  { id: 'TOOL-01', name: 'Cờ lê lực 24mm', category: ItemCategory.CCDC, unit: 'Cái', minStock: 1, currentStock: 3, status: 'Sẵn sàng', responsibleDept: 'Kho', location: 'Giá D-02', history: [] }
];

const now = new Date().toISOString();

export const INITIAL_REQUESTS: ProcurementRequest[] = [
  {
    id: 'REQ-001',
    requesterId: 'LT-012',
    requesterName: 'Anh Quang',
    itemId: 'PPE-01',
    itemName: 'Găng tay chống axit',
    quantity: 5,
    purpose: 'Cấp phát cho đội xe bồn mới chuyên chở HCl nồng độ cao',
    status: RequestStatus.PENDING,
    createdAt: now,
    estimatedCost: 1250000,
    evidenceUrl: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800',
    history: [
      {
        status: RequestStatus.PENDING,
        date: now,
        note: 'Hệ thống tự động khởi tạo đề xuất từ nhân viên.',
        actor: 'Anh Quang'
      }
    ]
  }
];

export const INITIAL_MAINTENANCE: MaintenanceRecord[] = [
  {
    id: 'MAINT-001',
    assetId: 'PUMP-01',
    assetName: 'Máy bơm hóa chất Axit HCl',
    lastService: '2024-01-15',
    cycleDays: 90,
    nextService: '2024-04-15',
    technicianNote: 'Đã thay ron phớt cao su chịu nhiệt',
    safetyCheck: true
  }
];
