/**
 * InventoryPage — CoreLink Warehouse
 * Location-based inventory management with capacity indicators
 * Shows stock by zone (A, B, C, D), utilization %, and quick actions
 */
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Search, Filter, Plus, Download, ScanLine, ChevronDown, AlertCircle, TrendingUp, Package } from "lucide-react";
import { toast } from "sonner";

const BRAND = "oklch(0.52 0.18 185)";
const BRAND_HEX = "#1a9b8e";

// Location-based inventory data
const locationInventory = [
  // Zone A — GPU Storage
  { id: "A-01", zone: "Zone A", type: "GPU Storage", items: [{ sku: "GPU-NV-4090-24G", name: "NVIDIA RTX 4090 24GB", qty: 32 }], capacity: 32, currentQty: 32, status: "full" },
  { id: "A-02", zone: "Zone A", type: "GPU Storage", items: [{ sku: "GPU-NV-4080-16G", name: "NVIDIA RTX 4080 16GB", qty: 20 }], capacity: 32, currentQty: 20, status: "normal" },
  { id: "A-03", zone: "Zone A", type: "GPU Storage", items: [{ sku: "GPU-AS-4080-16G", name: "ASUS ROG RTX 4080 16GB", qty: 3 }], capacity: 32, currentQty: 3, status: "low" },
  { id: "A-04", zone: "Zone A", type: "GPU Storage", items: [{ sku: "GPU-GB-4070-12G", name: "Gigabyte AORUS RTX 4070", qty: 18 }], capacity: 32, currentQty: 18, status: "normal" },

  // Zone B — CPU Storage
  { id: "B-01", zone: "Zone B", type: "CPU Storage", items: [{ sku: "CPU-IN-14900K", name: "Intel Core i9-14900K", qty: 2 }], capacity: 50, currentQty: 2, status: "low" },
  { id: "B-02", zone: "Zone B", type: "CPU Storage", items: [{ sku: "CPU-IN-14700K", name: "Intel Core i7-14700K", qty: 24 }], capacity: 50, currentQty: 24, status: "normal" },
  { id: "B-03", zone: "Zone B", type: "CPU Storage", items: [{ sku: "CPU-AM-7950X", name: "AMD Ryzen 9 7950X", qty: 13 }], capacity: 50, currentQty: 13, status: "normal" },
  { id: "B-04", zone: "Zone B", type: "CPU Storage", items: [{ sku: "CPU-AM-7700X", name: "AMD Ryzen 7 7700X", qty: 27 }], capacity: 50, currentQty: 27, status: "normal" },

  // Zone C — RAM Storage
  { id: "C-01", zone: "Zone C", type: "RAM Storage", items: [{ sku: "RAM-KG-DDR5-32", name: "Kingston Fury DDR5 32GB", qty: 0 }], capacity: 100, currentQty: 0, status: "empty" },
  { id: "C-02", zone: "Zone C", type: "RAM Storage", items: [{ sku: "RAM-CR-DDR5-64", name: "Corsair Dominator DDR5 64GB", qty: 55 }], capacity: 100, currentQty: 55, status: "normal" },
  { id: "C-03", zone: "Zone C", type: "RAM Storage", items: [{ sku: "RAM-GS-DDR5-32", name: "G.Skill Trident Z5 DDR5 32GB", qty: 34 }], capacity: 100, currentQty: 34, status: "normal" },

  // Zone D — SSD Storage
  { id: "D-01", zone: "Zone D", type: "SSD Storage", items: [{ sku: "SSD-SM-980P-2T", name: "Samsung 980 PRO 2TB", qty: 53 }], capacity: 80, currentQty: 53, status: "normal" },
  { id: "D-02", zone: "Zone D", type: "SSD Storage", items: [{ sku: "SSD-WD-BN-1T", name: "WD Black SN850X 1TB", qty: 5 }], capacity: 80, currentQty: 5, status: "low" },
];

const statusConfig = {
  full: { label: "Full", bg: "bg-blue-50", text: "text-blue-600", dot: "bg-blue-500", barColor: "#3B82F6" },
  normal: { label: "Normal", bg: "bg-emerald-50", text: "text-emerald-600", dot: "bg-emerald-500", barColor: "#10B981" },
  low: { label: "Low Stock", bg: "bg-amber-50", text: "text-amber-600", dot: "bg-amber-500", barColor: "#F59E0B" },
  empty: { label: "Empty", bg: "bg-gray-50", text: "text-gray-600", dot: "bg-gray-400", barColor: "#D1D5DB" },
};

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [zoneFilter, setZoneFilter] = useState("All");
  const [expandedLocation, setExpandedLocation] = useState<string | null>(null);

  const zones = ["All", "Zone A", "Zone B", "Zone C", "Zone D"];

  const filtered = locationInventory.filter((loc) => {
    const matchSearch = loc.id.toLowerCase().includes(search.toLowerCase()) ||
      loc.items.some(item => item.name.toLowerCase().includes(search.toLowerCase()));
    const matchZone = zoneFilter === "All" || loc.zone === zoneFilter;
    return matchSearch && matchZone;
  });

  const getUtilizationPercent = (current: number, capacity: number) => {
    return Math.round((current / capacity) * 100);
  };

  const totalCapacity = locationInventory.reduce((sum, loc) => sum + loc.capacity, 0);
  const totalUsed = locationInventory.reduce((sum, loc) => sum + loc.currentQty, 0);
  const overallUtilization = Math.round((totalUsed / totalCapacity) * 100);

  return (
    <DashboardLayout title="Inventory Management">
      {/* Top Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Locations", value: locationInventory.length.toString(), icon: "📍" },
          { label: "Overall Utilization", value: `${overallUtilization}%`, icon: "📊" },
          { label: "Total Capacity", value: totalCapacity.toString(), icon: "📦" },
          { label: "Items Stored", value: totalUsed.toString(), icon: "✓" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg border border-gray-100 shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 font-mono">{stat.value}</p>
              </div>
              <span className="text-3xl">{stat.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-4">
        <div className="flex flex-wrap gap-3">
          {/* Search */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 flex-1 min-w-[200px]">
            <Search size={14} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search location or item..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-sm text-gray-700 placeholder-gray-400 focus:outline-none w-full"
            />
          </div>

          {/* Zone filter */}
          <div className="flex items-center gap-1 p-1 rounded-lg border border-gray-200 bg-gray-50">
            {zones.map((z) => (
              <button
                key={z}
                onClick={() => setZoneFilter(z)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  zoneFilter === z ? "text-white shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
                style={zoneFilter === z ? { background: BRAND_HEX } : {}}
              >
                {z}
              </button>
            ))}
          </div>

          {/* Action buttons */}
          <button
            onClick={() => toast.info("Barcode scanner activated")}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <ScanLine size={14} />
            Scan
          </button>
          <button
            onClick={() => toast.info("Export feature coming soon")}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Download size={14} />
            Export
          </button>
        </div>
      </div>

      {/* Location Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((location) => {
          const sc = statusConfig[location.status as keyof typeof statusConfig];
          const utilPercent = getUtilizationPercent(location.currentQty, location.capacity);
          const isExpanded = expandedLocation === location.id;

          return (
            <div
              key={location.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div
                className="px-4 py-3 cursor-pointer hover:bg-gray-50/50 transition-colors flex items-center justify-between"
                onClick={() => setExpandedLocation(isExpanded ? null : location.id)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-gray-900 font-mono">{location.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sc.bg} ${sc.text}`}>
                      {sc.label}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{location.type}</p>
                </div>
                <ChevronDown
                  size={16}
                  className={`text-gray-400 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                />
              </div>

              {/* Capacity Bar */}
              <div className="px-4 py-3 border-t border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-600">Capacity</span>
                  <span className="text-xs font-bold text-gray-900 font-mono">
                    {location.currentQty}/{location.capacity}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full transition-all duration-300 rounded-full"
                    style={{
                      width: `${utilPercent}%`,
                      background: sc.barColor,
                    }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">{utilPercent}% utilized</p>
              </div>

              {/* Item Info (Collapsed) */}
              {!isExpanded && (
                <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/30">
                  <div className="flex items-center gap-2">
                    <Package size={12} className="text-gray-400" />
                    <p className="text-xs text-gray-600 truncate">
                      {location.items[0].name}
                    </p>
                  </div>
                </div>
              )}

              {/* Expanded Details */}
              {isExpanded && (
                <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/50 space-y-2">
                  {location.items.map((item, idx) => (
                    <div key={idx} className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500 font-mono mt-0.5">{item.sku}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-sm font-bold text-gray-900 font-mono">×{item.qty}</p>
                      </div>
                    </div>
                  ))}

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-3 pt-2 border-t border-gray-200">
                    <button
                      onClick={() => toast.info(`Transfer from ${location.id}`)}
                      className="flex-1 px-2 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-white transition-colors"
                    >
                      Transfer
                    </button>
                    <button
                      onClick={() => toast.info(`Adjust stock in ${location.id}`)}
                      className="flex-1 px-2 py-1.5 rounded-lg text-white text-xs font-medium transition-all"
                      style={{ background: BRAND_HEX }}
                    >
                      Adjust
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-12">
          <AlertCircle size={32} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-400 text-sm">No locations found matching your filters</p>
        </div>
      )}

      {/* Legend */}
      <div className="mt-6 bg-white rounded-xl border border-gray-100 shadow-sm p-4">
        <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">Status Legend</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(statusConfig).map(([key, config]) => (
            <div key={key} className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${config.dot}`} />
              <span className="text-xs text-gray-600">{config.label}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
