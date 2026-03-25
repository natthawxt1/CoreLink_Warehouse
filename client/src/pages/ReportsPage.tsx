/**
 * ReportsPage — Firstcraft WMS
 * Analytics and reporting dashboard with charts
 */
import DashboardLayout from "@/components/DashboardLayout";
import { Download, TrendingUp, TrendingDown } from "lucide-react";
import { toast } from "sonner";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, PieChart, Pie, Cell
} from "recharts";

const BRAND_HEX = "#1a9b8e";

const monthlyData = [
  { month: "Oct", received: 420, shipped: 380, transfers: 45 },
  { month: "Nov", received: 550, shipped: 490, transfers: 62 },
  { month: "Dec", received: 780, shipped: 720, transfers: 88 },
  { month: "Jan", received: 620, shipped: 580, transfers: 55 },
  { month: "Feb", received: 490, shipped: 460, transfers: 40 },
  { month: "Mar", received: 710, shipped: 650, transfers: 72 },
];

const topMovers = [
  { name: "NVIDIA RTX 4090", category: "GPU", moved: 284, value: 15023600 },
  { name: "Intel Core i9-14900K", category: "CPU", moved: 156, value: 2948400 },
  { name: "Kingston DDR5 32GB", category: "RAM", moved: 412, value: 2018800 },
  { name: "Samsung 980 PRO 2TB", category: "SSD", moved: 320, value: 2528000 },
  { name: "AMD Ryzen 9 7950X", category: "CPU", moved: 98, value: 2146200 },
];

const categoryPie = [
  { name: "GPU", value: 38, color: BRAND_HEX },
  { name: "CPU", value: 28, color: "#3B82F6" },
  { name: "RAM", value: 22, color: "#10B981" },
  { name: "SSD", value: 12, color: "#F59E0B" },
];

const kpis = [
  { label: "Total Items Received (MTD)", value: "710", change: "+14.5%", up: true },
  { label: "Total Items Shipped (MTD)", value: "650", change: "+12.1%", up: true },
  { label: "Inventory Accuracy", value: "99.8%", change: "+0.2%", up: true },
  { label: "Avg. Pick Time", value: "4.2 min", change: "-8%", up: true },
];

export default function ReportsPage() {
  return (
    <DashboardLayout title="Reports & Analytics">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-sm text-gray-500">March 2025 · IT Hardware Warehouse</p>
        </div>
        <div className="flex gap-2">
          <select className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none">
            <option>This Month</option>
            <option>Last Month</option>
            <option>Last 3 Months</option>
            <option>This Year</option>
          </select>
          <button
            onClick={() => toast.info("Export report as PDF/Excel")}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Download size={14} />
            Export
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="wms-stat-card">
            <p className="text-2xl font-bold text-gray-900 mb-1" style={{ fontFamily: 'Sora, sans-serif' }}>{kpi.value}</p>
            <p className="text-xs text-gray-500 mb-2">{kpi.label}</p>
            <div className={`flex items-center gap-1 text-xs font-medium ${kpi.up ? "text-emerald-600" : "text-red-500"}`}>
              {kpi.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {kpi.change} vs last month
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-4 mb-5">
        {/* Monthly Movement */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
              Monthly Stock Movement (6 Months)
            </h3>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E5E7EB" }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="received" name="Received" fill={BRAND_HEX} radius={[3, 3, 0, 0]} />
              <Bar dataKey="shipped" name="Shipped" fill="#3B82F6" radius={[3, 3, 0, 0]} />
              <Bar dataKey="transfers" name="Transfers" fill="#10B981" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-sm font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
            Movement by Category
          </h3>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={categoryPie} cx="50%" cy="50%" outerRadius={65} dataKey="value" paddingAngle={3}>
                {categoryPie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v) => [`${v}%`]} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {categoryPie.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
                  <span className="text-gray-600">{cat.name}</span>
                </div>
                <span className="font-bold text-gray-900">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Movers Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
            Top Moving Products — This Month
          </h3>
          <span className="text-xs text-gray-400">By quantity moved</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100" style={{ background: "oklch(0.975 0.003 240)" }}>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">#</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Product</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Category</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Units Moved</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Total Value</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {topMovers.map((item, i) => (
                <tr key={item.name} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-5 py-3 text-sm font-bold text-gray-400 font-mono">#{i + 1}</td>
                  <td className="px-5 py-3">
                    <p className="font-medium text-gray-900">{item.name}</p>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-md"
                      style={{ background: "oklch(0.95 0.03 185)", color: BRAND_HEX }}>
                      {item.category}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <span className="text-sm font-bold text-gray-900 font-mono">{item.moved.toLocaleString()}</span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <span className="text-sm font-medium text-gray-700">
                      ฿{item.value.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1 text-xs text-emerald-600">
                      <TrendingUp size={12} />
                      <span>+{(Math.random() * 20 + 5).toFixed(1)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
