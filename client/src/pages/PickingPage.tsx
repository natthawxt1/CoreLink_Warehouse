/**
 * PickingPage — Firstcraft WMS
 * Picking & Shipping module with pick lists and delivery notes
 */
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Truck, CheckCircle2, Clock, Package, MapPin, FileText, ChevronRight, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const BRAND = "oklch(0.52 0.18 185)";
const BRAND_HEX = "#1a9b8e";

const pickLists = [
  {
    id: "PKL-0234",
    order: "SO-2024-0445",
    customer: "TechHub Thailand",
    priority: "high",
    items: [
      { sku: "GPU-NV-4090-24G", name: "NVIDIA RTX 4090 24GB", qty: 2, location: "A-01", picked: false },
      { sku: "CPU-IN-14900K", name: "Intel Core i9-14900K", qty: 1, location: "B-01", picked: false },
      { sku: "RAM-CR-DDR5-64", name: "Corsair DDR5 64GB", qty: 4, location: "C-02", picked: false },
    ],
    status: "pending",
    dueTime: "14:00",
  },
  {
    id: "PKL-0233",
    order: "SO-2024-0444",
    customer: "IT Warehouse Co.",
    priority: "normal",
    items: [
      { sku: "GPU-GB-4070-12G", name: "Gigabyte AORUS RTX 4070", qty: 3, location: "A-04", picked: true },
      { sku: "SSD-SM-980P-2T", name: "Samsung 980 PRO 2TB", qty: 5, location: "D-01", picked: true },
    ],
    status: "in-progress",
    dueTime: "16:00",
  },
  {
    id: "PKL-0232",
    order: "SO-2024-0443",
    customer: "Component Plus",
    priority: "normal",
    items: [
      { sku: "CPU-AM-7950X", name: "AMD Ryzen 9 7950X", qty: 2, location: "B-03", picked: true },
      { sku: "RAM-GS-DDR5-32", name: "G.Skill Trident Z5 DDR5", qty: 8, location: "C-03", picked: true },
    ],
    status: "ready",
    dueTime: "12:00",
  },
];

const shippingQueue = [
  { id: "SHP-0445", order: "SO-2024-0443", customer: "Component Plus", items: 2, weight: "4.2 kg", carrier: "Kerry Express", trackingNo: "KRY-2024-88821", status: "dispatched" },
  { id: "SHP-0444", order: "SO-2024-0440", customer: "TechHub Thailand", items: 5, weight: "12.8 kg", carrier: "Flash Express", trackingNo: "FE-2024-44512", status: "dispatched" },
  { id: "SHP-0443", order: "SO-2024-0438", customer: "IT Warehouse Co.", items: 3, weight: "7.5 kg", carrier: "J&T Express", trackingNo: "JT-2024-99034", status: "delivered" },
];

const statusColors = {
  pending: { bg: "bg-gray-100", text: "text-gray-600", label: "Pending" },
  "in-progress": { bg: "bg-blue-50", text: "text-blue-600", label: "In Progress" },
  ready: { bg: "bg-emerald-50", text: "text-emerald-600", label: "Ready to Ship" },
  dispatched: { bg: "bg-amber-50", text: "text-amber-600", label: "Dispatched" },
  delivered: { bg: "bg-emerald-50", text: "text-emerald-600", label: "Delivered" },
};

const priorityColors = {
  high: { bg: "bg-amber-50", text: "text-amber-600", label: "High" },
  normal: { bg: "bg-gray-100", text: "text-gray-600", label: "Normal" },
};

export default function PickingPage() {
  const [activeList, setActiveList] = useState<string | null>(null);
  const [pickedItems, setPickedItems] = useState<Record<string, boolean>>({});

  const togglePick = (listId: string, sku: string) => {
    const key = `${listId}-${sku}`;
    setPickedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const isItemPicked = (listId: string, sku: string) => {
    const key = `${listId}-${sku}`;
    return pickedItems[key] ?? false;
  };

  const handleConfirmPick = (list: typeof pickLists[0]) => {
    const allPicked = list.items.every(item => isItemPicked(list.id, item.sku) || item.picked);
    if (!allPicked) {
      toast.error("Please pick all items before confirming");
      return;
    }
    toast.success(`Pick list ${list.id} confirmed! Ready for shipping.`);
    setActiveList(null);
  };

  return (
    <DashboardLayout title="Picking & Shipping">
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Pick Lists */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
              Active Pick Lists
            </h3>
            <button
              onClick={() => toast.info("Auto-generate pick list from pending orders")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-medium"
              style={{ background: BRAND }}
            >
              <FileText size={12} />
              Generate Pick List
            </button>
          </div>

          {pickLists.map((list) => {
            const sc = statusColors[list.status as keyof typeof statusColors];
            const pc = priorityColors[list.priority as keyof typeof priorityColors];
            const isExpanded = activeList === list.id;
            const pickedCount = list.items.filter(item => item.picked || isItemPicked(list.id, item.sku)).length;

            return (
              <div key={list.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                {/* List Header */}
                <div
                  className="px-5 py-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50/50 transition-colors"
                  onClick={() => setActiveList(isExpanded ? null : list.id)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-gray-900 font-mono">{list.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sc.bg} ${sc.text}`}>
                        {sc.label}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${pc.bg} ${pc.text}`}>
                        {pc.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="font-mono">{list.order}</span>
                      <span>{list.customer}</span>
                      <span className="flex items-center gap-1">
                        <Clock size={10} />
                        Due: {list.dueTime}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">{pickedCount}/{list.items.length}</p>
                    <p className="text-xs text-gray-400">items picked</p>
                  </div>
                  <ChevronRight size={16} className={`text-gray-400 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                </div>

                {/* Progress bar */}
                <div className="h-1 bg-gray-100">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${(pickedCount / list.items.length) * 100}%`,
                      background: pickedCount === list.items.length ? "#10B981" : BRAND_HEX,
                    }}
                  />
                </div>

                {/* Expanded pick items */}
                {isExpanded && (
                  <div className="px-5 py-4 border-t border-gray-50">
                    <div className="space-y-2 mb-4">
                      {list.items.map((item) => {
                        const isPicked = item.picked || isItemPicked(list.id, item.sku);
                        return (
                          <div
                            key={item.sku}
                            className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${
                              isPicked ? "border-emerald-200 bg-emerald-50/50" : "border-gray-100 bg-gray-50 hover:border-gray-200"
                            }`}
                            onClick={() => !item.picked && togglePick(list.id, item.sku)}
                          >
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                              isPicked ? "border-emerald-500 bg-emerald-500" : "border-gray-300"
                            }`}>
                              {isPicked && <CheckCircle2 size={12} className="text-white" />}
                            </div>
                            <div className="flex items-center gap-2 flex-1 min-w-0">
                              <span className="text-xs font-mono text-gray-500 bg-gray-200 px-1.5 py-0.5 rounded flex-shrink-0">
                                {item.location}
                              </span>
                              <span className={`text-sm font-medium truncate ${isPicked ? "text-gray-400 line-through" : "text-gray-800"}`}>
                                {item.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <span className="text-xs text-gray-400 font-mono">{item.sku}</span>
                              <span className="text-sm font-bold text-gray-900 font-mono">×{item.qty}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setActiveList(null)}
                        className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50"
                      >
                        Collapse
                      </button>
                      <button
                        onClick={() => handleConfirmPick(list)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-sm font-medium"
                        style={{ background: BRAND }}
                      >
                        <CheckCircle2 size={14} />
                        Confirm Pick
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Shipping Queue */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
            Shipping Queue
          </h3>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-50">
              {shippingQueue.map((ship) => {
                const sc = statusColors[ship.status as keyof typeof statusColors];
                return (
                  <div key={ship.id} className="px-4 py-3.5">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold font-mono text-gray-800">{ship.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sc.bg} ${sc.text}`}>
                        {sc.label}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{ship.customer}</p>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Package size={10} />{ship.items} items · {ship.weight}</span>
                      <span className="flex items-center gap-1"><Truck size={10} />{ship.carrier}</span>
                    </div>
                    {ship.trackingNo && (
                      <p className="text-xs font-mono text-blue-500 mt-1 cursor-pointer hover:underline"
                        onClick={() => toast.info(`Tracking: ${ship.trackingNo}`)}>
                        {ship.trackingNo}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/50">
              <button
                onClick={() => toast.info("View all shipments")}
                className="text-xs font-medium flex items-center gap-1"
                style={{ color: BRAND }}
              >
                View all shipments <ChevronRight size={12} />
              </button>
            </div>
          </div>

          {/* Today's shipping summary */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Today's Shipping</h4>
            <div className="space-y-2">
              {[
                { label: "Orders Shipped", value: "5" },
                { label: "Total Items", value: "183" },
                { label: "Pending Dispatch", value: "2" },
                { label: "Delivered", value: "3" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{label}</span>
                  <span className="text-sm font-bold text-gray-900 font-mono">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
