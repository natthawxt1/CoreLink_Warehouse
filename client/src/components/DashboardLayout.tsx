/**
 * DashboardLayout — CoreLink Warehouse
 * Design: Clean Enterprise Light — Navy sidebar, white content area
 * Persistent sidebar with collapsible support, top header with search/notifications
 */
import { useState } from "react";
import { useLocation } from "wouter";
import {
  LayoutDashboard, Package, PackagePlus, Truck, ArrowRightLeft,
  ClipboardList, BarChart3, Settings, Bell, Search, ChevronLeft,
  ChevronRight, LogOut, User, ScanLine, Menu, X, ChevronDown
} from "lucide-react";

const LOGO_URL = "/corelink-logo.png";
const BRAND = "oklch(0.52 0.18 185)";

const navGroups = [
  {
    label: "Overview",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    ],
  },
  {
    label: "Warehouse Operations",
    items: [
      { icon: PackagePlus, label: "Receiving", path: "/dashboard/receiving" },
      { icon: Package, label: "Inventory", path: "/dashboard/inventory" },
      { icon: ArrowRightLeft, label: "Transfer", path: "/dashboard/transfer" },
      { icon: Truck, label: "Picking & Shipping", path: "/dashboard/picking" },
    ],
  },
  {
    label: "Management",
    items: [
      { icon: ScanLine, label: "Cycle Count", path: "/dashboard/cycle-count" },
      { icon: ClipboardList, label: "Purchase Orders", path: "/dashboard/orders" },
      { icon: BarChart3, label: "Reports", path: "/dashboard/reports" },
    ],
  },
  {
    label: "System",
    items: [
      { icon: Settings, label: "Settings", path: "/dashboard/settings" },
    ],
  },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const [location, setLocation] = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const notifications = [
    { id: 1, text: "RTX 4090 stock is running low (3 units left)", time: "2m ago", type: "warning" },
    { id: 2, text: "PO-2024-0891 received successfully", time: "15m ago", type: "success" },
    { id: 3, text: "Transfer TRF-0234 completed", time: "1h ago", type: "info" },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full" style={{ background: "oklch(0.18 0.025 240)" }}>
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-4 border-b ${collapsed ? "justify-center" : ""}`}
        style={{ borderColor: "oklch(0.28 0.02 240)" }}>
        <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0">
          <img src={LOGO_URL} alt="WMS" className="w-full h-full object-cover" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-white text-sm font-bold leading-none" style={{ fontFamily: 'Sora, sans-serif' }}>CoreLink</p>
            <p className="text-xs mt-0.5" style={{ color: "oklch(0.55 0.01 240)" }}>Warehouse</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="text-xs font-semibold px-3 mb-1.5 uppercase tracking-wider"
                style={{ color: "oklch(0.45 0.01 240)" }}>
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = location === item.path || (item.path !== "/dashboard" && location.startsWith(item.path));
                return (
                  <button
                    key={item.path}
                    onClick={() => { setLocation(item.path); setMobileOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${collapsed ? "justify-center" : ""}`}
                    style={{
                      background: isActive ? "oklch(0.52 0.18 185 / 0.15)" : "transparent",
                      color: isActive ? "oklch(0.52 0.18 185)" : "oklch(0.65 0.01 240)",
                      borderLeft: isActive ? `3px solid ${BRAND}` : "3px solid transparent",
                    }}
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon size={17} />
                    {!collapsed && item.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Profile */}
      <div className={`p-3 border-t ${collapsed ? "flex justify-center" : ""}`}
        style={{ borderColor: "oklch(0.28 0.02 240)" }}>
        {collapsed ? (
          <button className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{ background: BRAND }}>
            A
          </button>
        ) : (
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-white/5 transition-colors">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ background: BRAND }}>
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Admin User</p>
              <p className="text-xs truncate" style={{ color: "oklch(0.5 0.01 240)" }}>admin@firstcraft.co.th</p>
            </div>
            <button
              onClick={() => setLocation("/login")}
              className="text-gray-500 hover:text-gray-300 transition-colors"
              title="Sign out"
            >
              <LogOut size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "oklch(0.965 0.003 240)" }}>
      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex flex-col flex-shrink-0 transition-all duration-300 relative"
        style={{ width: collapsed ? "64px" : "240px" }}
      >
        <SidebarContent />
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-16 w-6 h-6 rounded-full flex items-center justify-center shadow-md border z-10 transition-colors hover:bg-gray-50"
          style={{ background: "white", borderColor: "oklch(0.9 0.005 240)" }}
        >
          {collapsed ? <ChevronRight size={12} className="text-gray-500" /> : <ChevronLeft size={12} className="text-gray-500" />}
        </button>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="w-64 flex-shrink-0">
            <SidebarContent />
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex-shrink-0 bg-white border-b border-gray-100 px-4 sm:px-6 h-14 flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-500 hover:text-gray-700"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={20} />
          </button>

          {/* Page title */}
          <div className="flex-1">
            <h1 className="text-base font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
              {title || "Dashboard"}
            </h1>
          </div>

          {/* Search */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 w-56">
            <Search size={14} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search items, SKU..."
              className="bg-transparent text-sm text-gray-700 placeholder-gray-400 focus:outline-none w-full"
            />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <Bell size={17} className="text-gray-500" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: BRAND }} />
            </button>
            {notifOpen && (
              <div className="absolute right-0 top-10 w-72 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-900">Notifications</span>
                  <button onClick={() => setNotifOpen(false)}><X size={14} className="text-gray-400" /></button>
                </div>
                <div className="divide-y divide-gray-50">
                  {notifications.map((n) => (
                    <div key={n.id} className="px-4 py-3 hover:bg-gray-50 transition-colors">
                      <p className="text-xs text-gray-700 mb-0.5">{n.text}</p>
                      <p className="text-xs text-gray-400">{n.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User avatar */}
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{ background: BRAND }}>
            A
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
