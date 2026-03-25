/**
 * DashboardPage — Firstcraft WMS
 * Design: Clean Enterprise Light — bento grid KPI cards, charts, activity feed
 */
import DashboardLayout from "@/components/DashboardLayout";
import {
  Package, TrendingUp, TrendingDown, Truck, AlertTriangle,
  ArrowUpRight, ArrowDownRight, RefreshCw, CheckCircle2,
  Clock, PackagePlus, BarChart2
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

const BRAND = "oklch(0.52 0.18 185)";
const BRAND_HEX = "#1a9b8e";

const stockTrend = [
  { day: "Mon", received: 42, shipped: 38 },
  { day: "Tue", received: 65, shipped: 52 },
  { day: "Wed", received: 38, shipped: 45 },
  { day: "Thu", received: 80, shipped: 60 },
  { day: "Fri", received: 55, shipped: 70 },
  { day: "Sat", received: 30, shipped: 25 },
  { day: "Sun", received: 20, shipped: 18 },
];

const categoryData = [
  { name: "GPU", value: 284, color: BRAND_HEX },
  { name: "CPU", value: 412, color: "#3B82F6" },
  { name: "RAM", value: 650, color: "#10B981" },
  { name: "SSD", value: 320, color: "#F59E0B" },
  { name: "Other", value: 180, color: "#8B5CF6" },
];

const recentActivity = [
  { id: "RCV-0891", type: "Received", item: "NVIDIA RTX 4090 x 20", time: "10 min ago", status: "completed" },
  { id: "SHP-0445", type: "Shipped", item: "Intel Core i9-14900K x 5", time: "32 min ago", status: "completed" },
  { id: "TRF-0234", type: "Transfer", item: "Kingston DDR5 32GB x 50", time: "1h ago", status: "completed" },
  { id: "RCV-0890", type: "Received", item: "AMD Ryzen 9 7950X x 15", time: "2h ago", status: "completed" },
  { id: "SHP-0444", type: "Shipped", item: "ASUS ROG RTX 4080 x 3", time: "3h ago", status: "completed" },
  { id: "ALT-0021", type: "Alert", item: "Kingston DDR5 stock critical", time: "3h ago", status: "warning" },
];

const lowStockItems = [
  { name: "Kingston Fury DDR5 32GB", sku: "RAM-KG-DDR5-32", stock: 0, min: 20, category: "RAM" },
  { name: "Intel Core i9-14900K", sku: "CPU-IN-14900K", stock: 3, min: 10, category: "CPU" },
  { name: "ASUS ROG RTX 4080", sku: "GPU-AS-4080-16G", stock: 5, min: 15, category: "GPU" },
  { name: "Samsung 980 PRO 1TB", sku: "SSD-SM-980P-1T", stock: 8, min: 20, category: "SSD" },
];

const kpiCards = [
  {
    title: "Total SKUs",
    value: "1,846",
    change: "+12",
    changeLabel: "vs last week",
    up: true,
    icon: Package,
    color: "oklch(0.95 0.03 185)",
    iconColor: BRAND,
  },
  {
    title: "Items Received Today",
    value: "247",
    change: "+18%",
    changeLabel: "vs yesterday",
    up: true,
    icon: PackagePlus,
    color: "oklch(0.93 0.06 200)",
    iconColor: "oklch(0.45 0.18 200)",
  },
  {
    title: "Items Shipped Today",
    value: "183",
    change: "-5%",
    changeLabel: "vs yesterday",
    up: false,
    icon: Truck,
    color: "oklch(0.93 0.06 150)",
    iconColor: "oklch(0.4 0.18 150)",
  },
  {
    title: "Low Stock Alerts",
    value: "4",
    change: "+2",
    changeLabel: "new alerts",
    up: false,
    icon: AlertTriangle,
    color: "oklch(0.95 0.1 60)",
    iconColor: "oklch(0.5 0.18 60)",
  },
];

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard">
      {/* Welcome bar */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-gray-500">Good morning, Admin 👋</p>
          <p className="text-xs text-gray-400 mt-0.5">Monday, 24 March 2025 · IT Hardware Warehouse</p>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 transition-colors">
          <RefreshCw size={12} />
          Refresh
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpiCards.map((card) => (
          <div key={card.title} className="wms-stat-card">
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: card.color }}>
                <card.icon size={18} style={{ color: card.iconColor }} />
              </div>
              <div className={`flex items-center gap-0.5 text-xs font-medium ${card.up ? "text-emerald-600" : "text-red-500"}`}>
                {card.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {card.change}
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-0.5" style={{ fontFamily: 'Sora, sans-serif' }}>
              {card.value}
            </p>
            <p className="text-xs text-gray-500">{card.title}</p>
            <p className="text-xs text-gray-400 mt-0.5">{card.changeLabel}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        {/* Stock Movement Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
                Stock Movement — This Week
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">Items received vs shipped per day</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: BRAND_HEX }} />Received</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block bg-blue-500" />Shipped</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={stockTrend} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={BRAND_HEX} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={BRAND_HEX} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorShipped" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E5E7EB", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
              />
              <Area type="monotone" dataKey="received" stroke={BRAND_HEX} strokeWidth={2} fill="url(#colorReceived)" />
              <Area type="monotone" dataKey="shipped" stroke="#3B82F6" strokeWidth={2} fill="url(#colorShipped)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-sm font-bold text-gray-900 mb-1" style={{ fontFamily: 'Sora, sans-serif' }}>
            Inventory by Category
          </h3>
          <p className="text-xs text-gray-500 mb-4">Total: 1,846 SKUs</p>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={40} outerRadius={65}
                dataKey="value" paddingAngle={3}>
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value} SKUs`]} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
                  <span className="text-gray-600">{cat.name}</span>
                </div>
                <span className="font-medium text-gray-900 font-mono">{cat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Activity + Low Stock */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
              Recent Activity
            </h3>
            <span className="text-xs text-gray-400">Today</span>
          </div>
          <div className="divide-y divide-gray-50">
            {recentActivity.map((act) => (
              <div key={act.id} className="px-5 py-3 flex items-center gap-3 hover:bg-gray-50/50 transition-colors">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  act.status === "warning" ? "bg-amber-50" : "bg-emerald-50"
                }`}>
                  {act.status === "warning"
                    ? <AlertTriangle size={13} className="text-amber-500" />
                    : act.type === "Received"
                    ? <PackagePlus size={13} className="text-emerald-500" />
                    : act.type === "Shipped"
                    ? <Truck size={13} className="text-blue-500" />
                    : <RefreshCw size={13} className="text-purple-500" />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-700 font-mono">{act.id}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                      act.type === "Received" ? "bg-emerald-50 text-emerald-600"
                      : act.type === "Shipped" ? "bg-blue-50 text-blue-600"
                      : act.type === "Alert" ? "bg-amber-50 text-amber-600"
                      : "bg-purple-50 text-purple-600"
                    }`}>
                      {act.type}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 truncate mt-0.5">{act.item}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-400 flex-shrink-0">
                  <Clock size={10} />
                  {act.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
              Low Stock Alerts
            </h3>
            <span className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ background: "oklch(0.95 0.03 185)", color: BRAND }}>

              {lowStockItems.length} items
            </span>
          </div>
          <div className="divide-y divide-gray-50">
            {lowStockItems.map((item) => {
              const pct = Math.min(100, (item.stock / item.min) * 100);
              const isOut = item.stock === 0;
              return (
                <div key={item.sku} className="px-5 py-3.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-1.5 py-0.5 rounded"
                        style={{ background: "oklch(0.95 0.03 185)", color: BRAND }}>

                        {item.category}
                      </span>
                      <span className="text-xs font-medium text-gray-800 truncate max-w-[160px]">{item.name}</span>
                    </div>
                    <span className={`text-xs font-bold font-mono ${isOut ? "text-red-500" : "text-amber-500"}`}>
                      {item.stock}/{item.min}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        background: isOut ? "#EF4444" : pct < 40 ? "#F59E0B" : "#10B981",
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1 font-mono">{item.sku}</p>
                </div>
              );
            })}
          </div>
          <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/50">
            <button className="text-xs font-medium transition-colors flex items-center gap-1"
              style={{ color: BRAND }}>
              View all alerts →
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
