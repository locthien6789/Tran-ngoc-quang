
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ClipboardList, 
  Settings, 
  Bell, 
  User, 
  Wrench, 
  PlusCircle, 
  ChevronRight,
  ShieldCheck,
  Truck,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  Info,
  Calendar,
  UserCheck,
  X,
  Image as ImageIcon,
  History,
  Settings2,
  ExternalLink,
  CheckCircle2,
  Search,
  Filter,
  Download,
  FileText,
  LogOut,
  Lock,
  Eye,
  EyeOff,
  Printer,
  BadgeCheck,
  Clock,
  MapPin,
  Upload,
  Layers,
  ShoppingBag
} from 'lucide-react';
import { 
  INITIAL_INVENTORY, 
  INITIAL_REQUESTS, 
  INITIAL_STAFF, 
  INITIAL_MAINTENANCE,
  USER_ACCOUNTS
} from './mockData';
import { 
  InventoryItem, 
  ProcurementRequest, 
  RequestStatus, 
  ItemCategory, 
  MaintenanceRecord,
  Staff,
  StockHistoryEntry,
  RequestHistoryEntry,
  UserAccount,
  UserRole
} from './types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { getInventoryInsights } from './services/geminiService';

// --- Sub-components ---

const StatCard = ({ title, value, color, icon: Icon, onClick }: any) => (
  <button 
    onClick={onClick}
    className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4 transition-all hover:scale-[1.03] hover:shadow-xl hover:border-blue-100 group text-left w-full"
  >
    <div className={`p-4 rounded-2xl ${color} bg-opacity-10 group-hover:scale-110 transition-transform`}>
      <Icon className={`w-7 h-7 ${color.replace('bg-', 'text-')}`} />
    </div>
    <div>
      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{title}</p>
      <p className="text-3xl font-black text-slate-800 tracking-tighter">{value}</p>
    </div>
    <ChevronRight className="ml-auto w-5 h-5 text-gray-200 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
  </button>
);

// --- Login Screen ---

const Login: React.FC<{ onLogin: (user: UserAccount) => void }> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = USER_ACCOUNTS.find(u => u.username === username && u.password === password);
    if (user) onLogin(user);
    else setError('Tên đăng nhập hoặc mật khẩu không đúng!');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden p-12 space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center space-y-2">
          <div className="bg-blue-600 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-200 ring-8 ring-blue-50">
            <Truck className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase">Lộc Thiên</h1>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">Material Control System</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-5">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Tài khoản (SĐT)</label>
              <div className="relative group">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full pl-14 pr-4 py-4.5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-600 focus:bg-white transition-all font-bold text-slate-700" placeholder="Số điện thoại..." required />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Mật khẩu</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-14 pr-14 py-4.5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-600 focus:bg-white transition-all font-bold text-slate-700" placeholder="••••••" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-600 transition-colors">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
          {error && <div className="bg-red-50 text-red-600 text-xs font-bold p-4 rounded-2xl border border-red-100 flex items-center gap-3"><AlertTriangle className="w-5 h-5" />{error}</div>}
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-2xl shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-3">ĐĂNG NHẬP <ChevronRight className="w-5 h-5" /></button>
        </form>
      </div>
    </div>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [user, setUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem('locThien_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'requests' | 'maintenance' | 'staff'>('dashboard');
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [requests, setRequests] = useState<ProcurementRequest[]>(INITIAL_REQUESTS);
  const [maintenance] = useState<MaintenanceRecord[]>(INITIAL_MAINTENANCE);
  
  // AI Insights
  const [insights, setInsights] = useState<string>("");
  const [loadingInsights, setLoadingInsights] = useState(false);

  // Modals
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [showAddInventoryForm, setShowAddInventoryForm] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<ProcurementRequest | null>(null);
  const [selectedInventoryItem, setSelectedInventoryItem] = useState<InventoryItem | null>(null);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [inventoryFilterMode, setInventoryFilterMode] = useState<'ALL' | 'LOW_STOCK'>('ALL');

  // Form States
  const [formItemId, setFormItemId] = useState("");
  const [formQuantity, setFormQuantity] = useState<number>(0);
  const [formPurpose, setFormPurpose] = useState("");
  
  // Add Inventory Form State
  const [newInv, setNewInv] = useState<Partial<InventoryItem>>({
    id: '', name: '', category: ItemCategory.CCDC, unit: 'Cái', minStock: 1, currentStock: 0, location: '', supplier: ''
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem('locThien_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('locThien_user');
    }
  }, [user]);

  // Dashboard Navigation Logic
  const navigateToInventory = (filter: 'ALL' | 'LOW_STOCK' = 'ALL') => {
    setActiveTab('inventory');
    setInventoryFilterMode(filter);
  };

  const navigateToRequests = (statusFilter?: RequestStatus) => {
    setActiveTab('requests');
    // In a real app, we'd set a specific filter state here
  };

  const navigateToMaintenance = () => {
    setActiveTab('maintenance');
  };

  // Logic lọc dữ liệu kho
  const filteredInventory = useMemo(() => {
    return inventory.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           item.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === "ALL" || item.category === categoryFilter;
      const matchesMode = inventoryFilterMode === 'ALL' || item.currentStock < item.minStock;
      return matchesSearch && matchesCategory && matchesMode;
    });
  }, [inventory, searchTerm, categoryFilter, inventoryFilterMode]);

  const filteredRequests = useMemo(() => {
    if (user?.role === UserRole.DRIVER) return requests.filter(r => r.requesterId === user.staffId);
    return requests;
  }, [requests, user]);

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formItemId || formQuantity <= 0 || !user) return;
    const item = inventory.find(i => i.id === formItemId);
    const newReq: ProcurementRequest = {
      id: `REQ-${Date.now().toString().slice(-6)}`,
      requesterId: user.staffId,
      requesterName: user.name,
      itemId: formItemId,
      itemName: item?.name || "Vật tư",
      quantity: formQuantity,
      purpose: formPurpose,
      status: RequestStatus.PENDING,
      createdAt: new Date().toISOString(),
      history: [{ status: RequestStatus.PENDING, date: new Date().toISOString(), note: 'Nhân viên khởi tạo.', actor: user.name }]
    };
    setRequests(prev => [newReq, ...prev]);
    setShowRequestForm(false);
    setFormItemId(""); setFormQuantity(0); setFormPurpose("");
  };

  const handleAddInventory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInv.id || !newInv.name) return;
    const item: InventoryItem = {
      ...(newInv as InventoryItem),
      status: 'Sẵn sàng',
      responsibleDept: user?.role === UserRole.ADMIN ? 'Admin' : 'Kho',
      history: [{ id: 'H0', date: new Date().toISOString().split('T')[0], type: 'IN', quantity: newInv.currentStock || 0, balanceAfter: newInv.currentStock || 0, note: 'Khởi tạo mã vật tư mới', operator: user?.name || 'Admin' }]
    };
    setInventory(prev => [item, ...prev]);
    setShowAddInventoryForm(false);
    setNewInv({ id: '', name: '', category: ItemCategory.CCDC, unit: 'Cái', minStock: 1, currentStock: 0, location: '', supplier: '' });
  };

  const handleImportExcel = () => {
    // Giả lập import
    alert("Đang giả lập đọc file Excel... Hệ thống sẽ tự động thêm 3 mã vật tư mẫu.");
    const mockExcelItems: InventoryItem[] = [
      { id: 'TOOL-99', name: 'Cờ lê thủy lực chuyên dụng', category: ItemCategory.CCDC, unit: 'Bộ', minStock: 1, currentStock: 2, status: 'Sẵn sàng', responsibleDept: 'Kho', location: 'Khu A-01', history: [] },
      { id: 'CHEM-02', name: 'Hóa chất xúc tác loại B', category: ItemCategory.CONSUMABLE, unit: 'Can', minStock: 10, currentStock: 5, status: 'Hết hàng', responsibleDept: 'Sản xuất', location: 'Kho lạnh 2', history: [] },
      { id: 'PPE-10', name: 'Mặt nạ phòng độc 3M', category: ItemCategory.PPE, unit: 'Cái', minStock: 5, currentStock: 12, status: 'Sẵn sàng', responsibleDept: 'An toàn', location: 'Tủ 05', history: [] }
    ];
    setInventory(prev => [...mockExcelItems, ...prev]);
  };

  const fetchInsights = async () => {
    if (user?.role === UserRole.DRIVER) return; 
    setLoadingInsights(true);
    try {
      const result = await getInventoryInsights(inventory, requests);
      setInsights(result);
    } catch (err) { setInsights("Lỗi phân tích."); }
    finally { setLoadingInsights(false); }
  };

  if (!user) return <Login onLogin={setUser} />;

  const canManageInventory = user.role === UserRole.ADMIN || user.role === UserRole.STOREKEEPER;
  const canApprove = user.role === UserRole.ADMIN;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden text-slate-900">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-white flex flex-col hidden md:flex shrink-0">
        <div className="p-8 flex items-center gap-4 border-b border-slate-800">
          <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-900/40">
            <Truck className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="font-black text-xl leading-none uppercase tracking-tighter">Lộc Thiên</h1>
            <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-black">Warehouse Management</p>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-3 overflow-y-auto">
          {user.role === UserRole.ADMIN && (
            <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-2xl shadow-blue-900/40' : 'text-slate-400 hover:bg-slate-800'}`}>
              <LayoutDashboard className="w-5 h-5" /> <span className="font-bold text-sm">Bàn điều hành</span>
            </button>
          )}
          {canManageInventory && (
            <button onClick={() => navigateToInventory()} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${activeTab === 'inventory' ? 'bg-blue-600 text-white shadow-2xl shadow-blue-900/40' : 'text-slate-400 hover:bg-slate-800'}`}>
              <Package className="w-5 h-5" /> <span className="font-bold text-sm">Kho vật tư</span>
            </button>
          )}
          <button onClick={() => setActiveTab('requests')} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${activeTab === 'requests' ? 'bg-blue-600 text-white shadow-2xl shadow-blue-900/40' : 'text-slate-400 hover:bg-slate-800'}`}>
            <ClipboardList className="w-5 h-5" /> <span className="font-bold text-sm">Đề xuất mua sắm</span>
          </button>
          <button onClick={() => setActiveTab('maintenance')} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${activeTab === 'maintenance' ? 'bg-blue-600 text-white shadow-2xl shadow-blue-900/40' : 'text-slate-400 hover:bg-slate-800'}`}>
            <Wrench className="w-5 h-5" /> <span className="font-bold text-sm">Bảo trì thiết bị</span>
          </button>
        </nav>

        <div className="p-6 border-t border-slate-800">
          <div className="bg-slate-800/50 p-4 rounded-3xl flex items-center gap-4 mb-4">
             <div className="w-10 h-10 rounded-2xl bg-slate-700 flex items-center justify-center font-black text-blue-400">
               {user.name.charAt(0)}
             </div>
             <div className="overflow-hidden">
               <p className="text-sm font-black truncate">{user.name}</p>
               <p className="text-[10px] text-slate-500 uppercase font-black">{user.role}</p>
             </div>
          </div>
          <button onClick={() => setUser(null)} className="w-full flex items-center justify-center gap-2 text-red-400 font-black text-[10px] uppercase hover:text-red-300 transition-colors">
            <LogOut className="w-4 h-4" /> Đăng xuất hệ thống
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative bg-[#F8FAFC]">
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-20 px-10 py-6 flex justify-between items-center">
          <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">
            {activeTab === 'dashboard' && 'Dashboard Quản Trị'}
            {activeTab === 'inventory' && 'Kiểm Soát Tồn Kho'}
            {activeTab === 'requests' && 'Quản Lý Mua Sắm'}
            {activeTab === 'maintenance' && 'Lịch Trình Bảo Trì'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-100 rounded-2xl text-gray-400 relative">
               <Bell className="w-5 h-5" />
               <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            {activeTab === 'inventory' && canManageInventory && (
              <button onClick={() => setShowAddInventoryForm(true)} className="bg-slate-900 text-white text-[10px] font-black px-6 py-3.5 rounded-2xl flex items-center gap-2 hover:bg-black transition-all shadow-xl shadow-slate-200 uppercase">
                <PlusCircle className="w-4 h-4" /> Thêm Mã Vật Tư
              </button>
            )}
            <button onClick={() => setShowRequestForm(true)} className="bg-blue-600 text-white text-[10px] font-black px-6 py-3.5 rounded-2xl flex items-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 uppercase">
              <ShoppingBag className="w-4 h-4" /> Tạo Đề Xuất
            </button>
          </div>
        </header>

        <div className="p-10">
          {activeTab === 'dashboard' && (
            <div className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Tổng mã vật tư" value={inventory.length} color="bg-blue-600" icon={Package} onClick={() => navigateToInventory('ALL')} />
                <StatCard title="Đề xuất chờ duyệt" value={requests.filter(r => r.status === RequestStatus.PENDING).length} color="bg-amber-500" icon={ClipboardList} onClick={() => navigateToRequests()} />
                <StatCard title="Xe cần bảo trì" value={maintenance.length} color="bg-rose-500" icon={Wrench} onClick={() => navigateToMaintenance()} />
                <StatCard title="Vật tư dưới mức Min" value={inventory.filter(i => i.currentStock < i.minStock).length} color="bg-indigo-600" icon={AlertTriangle} onClick={() => navigateToInventory('LOW_STOCK')} />
              </div>

              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-20 transition-opacity">
                    <Sparkles className="w-40 h-40 text-indigo-600" />
                 </div>
                 <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                       <div className="bg-indigo-100 p-3 rounded-2xl">
                          <ShieldCheck className="w-6 h-6 text-indigo-600" />
                       </div>
                       <div>
                          <h3 className="font-black text-slate-800 uppercase text-sm tracking-widest">Trợ lý Kho 20 năm (AI Analysis)</h3>
                          <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Phân tích rủi ro & Tối ưu hóa tồn kho</p>
                       </div>
                    </div>
                    <button onClick={fetchInsights} disabled={loadingInsights} className="bg-indigo-50 text-indigo-600 p-3 rounded-2xl hover:bg-indigo-100 transition-colors">
                       <RefreshCw className={`w-5 h-5 ${loadingInsights ? 'animate-spin' : ''}`} />
                    </button>
                 </div>
                 <div className="bg-slate-50 p-6 rounded-3xl text-slate-700 text-sm leading-relaxed whitespace-pre-line border border-slate-100 shadow-inner">
                    {loadingInsights ? "Hệ thống đang rà soát từng can hóa chất, từng bộ CCDC..." : insights || "Nhấn nút làm mới để AI Lộc Thiên phân tích kho của bạn."}
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-wrap gap-6 items-center">
                 <div className="relative flex-1 min-w-[300px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                    <input type="text" placeholder="Tìm tên vật tư, mã SKU, vị trí..." className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all font-bold" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                 </div>
                 <div className="flex gap-2 p-1.5 bg-gray-50 rounded-2xl border border-gray-100">
                    <button onClick={() => setInventoryFilterMode('ALL')} className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all ${inventoryFilterMode === 'ALL' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>Tất cả</button>
                    <button onClick={() => setInventoryFilterMode('LOW_STOCK')} className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all ${inventoryFilterMode === 'LOW_STOCK' ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'text-gray-400 hover:text-gray-600'}`}>Cảnh báo ({inventory.filter(i => i.currentStock < i.minStock).length})</button>
                 </div>
              </div>

              <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-100">
                    <tr>
                      <th className="px-10 py-6">Mã & Thông tin vật tư</th>
                      <th className="px-6 py-6">Nhóm / Phân loại</th>
                      <th className="px-6 py-6">Vị trí kho</th>
                      <th className="px-6 py-6 text-center">Tồn / Min</th>
                      <th className="px-6 py-6 text-right">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredInventory.map(item => (
                      <tr key={item.id} className="hover:bg-blue-50/30 group cursor-pointer transition-colors" onClick={() => setSelectedInventoryItem(item)}>
                        <td className="px-10 py-6">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                                 <Package className="w-6 h-6" />
                              </div>
                              <div>
                                 <p className="font-black text-slate-800 tracking-tight">{item.id}</p>
                                 <p className="text-slate-500 text-xs font-bold">{item.name}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-6 py-6">
                           <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest">{item.category}</span>
                        </td>
                        <td className="px-6 py-6">
                           <div className="flex items-center gap-2 text-xs font-bold text-slate-400 group-hover:text-blue-500">
                              <MapPin className="w-3 h-3" /> {item.location || 'Chưa gán'}
                           </div>
                        </td>
                        <td className="px-6 py-6 text-center">
                           <p className={`text-lg font-black ${item.currentStock < item.minStock ? 'text-red-600 animate-pulse' : 'text-slate-800'}`}>
                              {item.currentStock} <span className="text-[10px] text-slate-400 font-bold ml-1 uppercase">{item.unit}</span>
                           </p>
                           <p className="text-[9px] text-slate-300 font-bold uppercase mt-1">Định mức: {item.minStock}</p>
                        </td>
                        <td className="px-10 py-6 text-right">
                           <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase ${item.status === 'Sẵn sàng' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                              {item.status}
                           </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'requests' && (
             <div className="grid grid-cols-1 gap-6">
                {filteredRequests.map(req => (
                  <div key={req.id} onClick={() => setSelectedRequest(req)} className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-xl hover:border-blue-200 transition-all cursor-pointer group">
                     <div className="flex items-center gap-6">
                        <div className="bg-blue-50 p-5 rounded-2xl group-hover:scale-110 transition-transform">
                           <ShoppingBag className="w-8 h-8 text-blue-600" />
                        </div>
                        <div>
                           <div className="flex items-center gap-3">
                              <h4 className="font-black text-xl text-slate-800 tracking-tight">{req.itemName}</h4>
                              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${req.status === RequestStatus.PENDING ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'}`}>{req.status}</span>
                           </div>
                           <div className="flex items-center gap-6 text-xs text-slate-400 font-bold mt-2 uppercase tracking-widest">
                              <span>Mã: {req.id}</span>
                              <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {req.requesterName}</span>
                              <span className="flex items-center gap-1.5 text-slate-800"><Layers className="w-3.5 h-3.5" /> SL: {req.quantity}</span>
                           </div>
                        </div>
                     </div>
                     <ChevronRight className="w-6 h-6 text-slate-200 group-hover:text-blue-500" />
                  </div>
                ))}
             </div>
          )}
        </div>
      </main>

      {/* Modal: Add Inventory (Thêm vật tư) */}
      {showAddInventoryForm && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-[120] p-4 backdrop-blur-md">
           <div className="bg-white rounded-[40px] w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
              <div className="bg-slate-900 p-10 text-white flex justify-between items-start">
                 <div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter">Thêm Mã Vật Tư Mới</h3>
                    <p className="text-slate-400 text-xs font-bold mt-2">Dành cho quản lý kho chuyên nghiệp</p>
                 </div>
                 <button onClick={() => setShowAddInventoryForm(false)} className="bg-white/10 hover:bg-white/20 p-3 rounded-2xl"><X className="w-6 h-6"/></button>
              </div>
              
              <div className="p-10">
                 {/* Tabs Import */}
                 <div className="flex gap-4 p-1.5 bg-gray-50 rounded-2xl border border-gray-100 mb-8">
                    <button className="flex-1 py-4 rounded-xl text-[10px] font-black uppercase bg-white text-blue-600 shadow-sm">Nhập thủ công</button>
                    <button onClick={handleImportExcel} className="flex-1 py-4 rounded-xl text-[10px] font-black uppercase text-gray-400 hover:text-gray-600 flex items-center justify-center gap-2">
                       <Upload className="w-4 h-4" /> Import Excel
                    </button>
                 </div>

                 <form onSubmit={handleAddInventory} className="grid grid-cols-2 gap-6">
                    <div className="col-span-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Tên vật tư (đầy đủ)</label>
                       <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4.5 text-sm font-bold mt-2" placeholder="Ví dụ: Máy bơm HCl công suất cao..." value={newInv.name} onChange={e => setNewInv({...newInv, name: e.target.value})} required />
                    </div>
                    <div>
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Mã SKU / Mã nội bộ</label>
                       <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4.5 text-sm font-bold mt-2" placeholder="PUMP-001..." value={newInv.id} onChange={e => setNewInv({...newInv, id: e.target.value})} required />
                    </div>
                    <div>
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Phân nhóm</label>
                       <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4.5 text-sm font-bold mt-2" value={newInv.category} onChange={e => setNewInv({...newInv, category: e.target.value as ItemCategory})}>
                          {Object.values(ItemCategory).map(c => <option key={c} value={c}>{c}</option>)}
                       </select>
                    </div>
                    <div>
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Số lượng đầu kỳ</label>
                       <input type="number" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4.5 text-sm font-bold mt-2" value={newInv.currentStock} onChange={e => setNewInv({...newInv, currentStock: parseInt(e.target.value) || 0})} />
                    </div>
                    <div>
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Vị trí lưu kho</label>
                       <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4.5 text-sm font-bold mt-2" placeholder="Khu A-01..." value={newInv.location} onChange={e => setNewInv({...newInv, location: e.target.value})} />
                    </div>
                    <div className="col-span-2 pt-4">
                       <button type="submit" className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl shadow-2xl shadow-blue-200 uppercase tracking-widest active:scale-95 transition-all">Lưu & Khởi tạo mã vật tư</button>
                    </div>
                 </form>
              </div>
           </div>
        </div>
      )}

      {/* Modal: Create Request (Tạo đề xuất) */}
      {showRequestForm && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-[110] p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[40px] w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="bg-blue-600 p-10 text-white flex justify-between items-start">
               <div>
                  <h3 className="text-2xl font-black uppercase tracking-tighter">Phiếu Đề Xuất Mua Sắm</h3>
                  <p className="text-blue-100 text-xs font-bold mt-2 tracking-widest">Luồng phê duyệt tự động Lộc Thiên</p>
               </div>
               <button onClick={() => setShowRequestForm(false)} className="bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-all"><X className="w-6 h-6" /></button>
            </div>
            
            <form onSubmit={handleCreateRequest} className="p-10 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Lựa chọn vật tư cần mua</label>
                <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4.5 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-600" value={formItemId} onChange={(e) => setFormItemId(e.target.value)} required>
                  <option value="">-- Chọn vật tư trong kho --</option>
                  {inventory.map(i => <option key={i.id} value={i.id}>{i.id} - {i.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Số lượng</label>
                  <input type="number" className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4.5 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-50" placeholder="0" value={formQuantity || ""} onChange={(e) => setFormQuantity(parseInt(e.target.value) || 0)} required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Đơn vị</label>
                  <input type="text" className="w-full bg-slate-100 border border-slate-100 rounded-2xl p-4.5 text-sm font-bold text-slate-400" value={inventory.find(i => i.id === formItemId)?.unit || "---"} disabled />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1">Lý do khẩn cấp / Mục đích sử dụng</label>
                <textarea className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4.5 text-sm font-bold outline-none h-32 resize-none" placeholder="Ví dụ: Ron phớt máy bơm HCl bị mòn gây rò rỉ, cần thay thế khẩn cấp..." value={formPurpose} onChange={(e) => setFormPurpose(e.target.value)} required></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl shadow-2xl shadow-blue-200 uppercase tracking-widest active:scale-95 transition-all">Gửi Ban Điều Hành Xét Duyệt</button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Thẻ Kho Chi Tiết (Inventory Detail) */}
      {selectedInventoryItem && (
        <div className="fixed inset-0 bg-slate-900/80 flex items-center justify-center z-[110] p-4 backdrop-blur-xl">
           <div className="bg-white rounded-[40px] w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh] animate-in fade-in slide-in-from-bottom-8 duration-500">
              <div className={`p-10 text-white relative overflow-hidden ${selectedInventoryItem.currentStock < selectedInventoryItem.minStock ? 'bg-rose-600' : 'bg-slate-900'}`}>
                 <div className="relative z-10 flex justify-between items-start">
                    <div>
                       <div className="flex items-center gap-3 mb-4">
                          <span className="bg-white/10 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md">Pháp lý Kho Lộc Thiên</span>
                       </div>
                       <h3 className="text-5xl font-black tracking-tighter mb-2 uppercase">{selectedInventoryItem.name}</h3>
                       <div className="flex gap-6 text-sm font-bold opacity-80">
                          <span className="flex items-center gap-2"><Layers className="w-4 h-4"/> SKU: {selectedInventoryItem.id}</span>
                          <span className="flex items-center gap-2"><MapPin className="w-4 h-4"/> Vị trí: {selectedInventoryItem.location || 'Chưa định vị'}</span>
                       </div>
                    </div>
                    <button onClick={() => setSelectedInventoryItem(null)} className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl"><X className="w-8 h-8"/></button>
                 </div>
              </div>
              <div className="flex-1 overflow-y-auto p-12 bg-slate-50/30 space-y-12">
                 <div className="grid grid-cols-4 gap-6">
                    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 ring-1 ring-slate-100">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Tồn kho hiện tại</p>
                       <p className={`text-4xl font-black ${selectedInventoryItem.currentStock < selectedInventoryItem.minStock ? 'text-rose-600' : 'text-slate-900'}`}>{selectedInventoryItem.currentStock} <span className="text-sm uppercase font-bold text-gray-400">{selectedInventoryItem.unit}</span></p>
                    </div>
                    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Định mức tối thiểu</p>
                       <p className="text-4xl font-black text-slate-900">{selectedInventoryItem.minStock} <span className="text-sm uppercase font-bold text-gray-400">{selectedInventoryItem.unit}</span></p>
                    </div>
                    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Nhóm vật tư</p>
                       <p className="text-xl font-black text-slate-800 uppercase tracking-tight mt-1">{selectedInventoryItem.category}</p>
                    </div>
                    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Bộ phận quản lý</p>
                       <p className="text-xl font-black text-slate-800 uppercase tracking-tight mt-1">{selectedInventoryItem.responsibleDept}</p>
                    </div>
                 </div>

                 <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                       <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-3"><History className="w-5 h-5"/> Nhật ký biến động kho (Thẻ kho)</h5>
                       <button className="text-[10px] font-black text-blue-600 flex items-center gap-2 hover:underline uppercase"><Printer className="w-4 h-4"/> In thẻ kho</button>
                    </div>
                    <table className="w-full text-left">
                       <thead className="bg-gray-50 text-[9px] font-black uppercase text-gray-400 tracking-tighter border-b border-gray-100">
                          <tr>
                             <th className="px-10 py-5">Ngày tháng</th>
                             <th className="px-6 py-5">Nội dung diễn giải</th>
                             <th className="px-6 py-5">Nhân sự thực hiện</th>
                             <th className="px-6 py-5 text-right">Nhập</th>
                             <th className="px-6 py-5 text-right">Xuất</th>
                             <th className="px-10 py-5 text-right">Tồn cuối</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-gray-50">
                          {selectedInventoryItem.history?.map((h, i) => (
                             <tr key={i} className="text-xs hover:bg-slate-50">
                                <td className="px-10 py-5 font-bold text-slate-400">{h.date}</td>
                                <td className="px-6 py-5 font-black text-slate-800 tracking-tight">{h.note}</td>
                                <td className="px-6 py-5 text-slate-500 font-bold">{h.operator}</td>
                                <td className="px-6 py-5 text-right font-black text-green-600">{h.type === 'IN' ? `+${h.quantity}` : ''}</td>
                                <td className="px-6 py-5 text-right font-black text-rose-600">{h.type === 'OUT' ? `-${h.quantity}` : ''}</td>
                                <td className="px-10 py-5 text-right font-black text-slate-900">{h.balanceAfter}</td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Modal: Request Detail */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-[110] p-4 backdrop-blur-md">
           <div className="bg-white rounded-[40px] w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in slide-in-from-bottom-8 duration-500">
              <div className={`p-10 text-white relative overflow-hidden ${selectedRequest.status === RequestStatus.PENDING ? 'bg-amber-500' : 'bg-green-600'}`}>
                 <div className="relative z-10 flex justify-between items-start">
                    <div>
                       <h3 className="text-3xl font-black uppercase tracking-tighter leading-none">{selectedRequest.itemName}</h3>
                       <p className="mt-2 text-white/80 font-bold uppercase text-[10px] tracking-widest">Hồ sơ đề xuất: #{selectedRequest.id}</p>
                    </div>
                    <button onClick={() => setSelectedRequest(null)} className="bg-white/10 hover:bg-white/20 p-3 rounded-2xl"><X className="w-6 h-6"/></button>
                 </div>
              </div>
              <div className="flex-1 overflow-y-auto p-10 space-y-10 bg-slate-50/50">
                 <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                       <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Người yêu cầu</p>
                       <p className="font-black text-slate-800 text-lg tracking-tight">{selectedRequest.requesterName}</p>
                    </div>
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                       <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Số lượng</p>
                       <p className="font-black text-slate-800 text-3xl tracking-tighter">{selectedRequest.quantity}</p>
                    </div>
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center">
                       <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Trạng thái</p>
                       <p className="font-black text-slate-800 uppercase text-xs mt-2">{selectedRequest.status}</p>
                    </div>
                 </div>
                 <div className="space-y-4">
                    <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Lý do & Mục đích đề xuất:</h5>
                    <div className="bg-white p-8 rounded-[32px] border border-gray-100 italic text-slate-700 leading-relaxed ring-8 ring-blue-50/30 text-base">
                       "{selectedRequest.purpose}"
                    </div>
                 </div>
                 <div className="space-y-6">
                    <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tiến trình phê duyệt:</h5>
                    <div className="relative pl-10 space-y-8 before:content-[''] before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-blue-100">
                       {selectedRequest.history.map((h, i) => (
                         <div key={i} className="relative group">
                            <div className="absolute -left-[30px] w-8 h-8 rounded-xl bg-white border-4 border-blue-500 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                               <ShieldCheck className="w-4 h-4 text-blue-500" />
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                               <p className="text-sm font-black text-slate-800 uppercase tracking-tight">{h.actor} - {h.status}</p>
                               <p className="text-xs text-slate-500 font-bold mt-1">"{h.note}"</p>
                               <p className="text-[10px] text-slate-400 mt-3 font-black uppercase tracking-widest">{new Date(h.date).toLocaleString('vi-VN')}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

    </div>
  );
};

export default App;
