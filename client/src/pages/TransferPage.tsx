/**
 * TransferPage — Firstcraft WMS
 * Internal stock transfer management with approval workflow
 * Aligns with Transfer model: PENDING → APPROVED → IN_PROGRESS → COMPLETED
 */
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Plus, Search, Filter, CheckCircle2, Clock, AlertCircle, ArrowRight, MoreVertical, Download } from "lucide-react";
import { toast } from "sonner";

const BRAND = "oklch(0.52 0.18 185)";
const BRAND_HEX = "#1a9b8e";

// Mock transfer data aligned with Transfer model
const transfersData = [
  {
    id: 1,
    transferNumber: "TRF-2026-00001",
    fromLocation: "A-01",
    toLocation: "A-02",
    item: { sku: "GPU-NV-4090-24G", name: "NVIDIA RTX 4090 24GB" },
    quantity: 5,
    reason: "REBALANCE",
    status: "COMPLETED",
    initiatedBy: "John Admin",
    approvedBy: "Sarah Supervisor",
    completedAt: "2026-03-24 14:30",
    createdAt: "2026-03-24 10:15",
  },
  {
    id: 2,
    transferNumber: "TRF-2026-00002",
    fromLocation: "B-02",
    toLocation: "B-04",
    item: { sku: "CPU-IN-14700K", name: "Intel Core i7-14700K" },
    quantity: 8,
    reason: "CONSOLIDATION",
    status: "IN_PROGRESS",
    initiatedBy: "Mike Warehouse",
    approvedBy: "Sarah Supervisor",
    completedAt: null,
    createdAt: "2026-03-25 08:45",
  },
  {
    id: 3,
    transferNumber: "TRF-2026-00003",
    fromLocation: "C-01",
    toLocation: "C-02",
    item: { sku: "RAM-KG-DDR5-32", name: "Kingston Fury DDR5 32GB" },
    quantity: 20,
    reason: "REBALANCE",
    status: "APPROVED",
    initiatedBy: "Emma Staff",
    approvedBy: "Sarah Supervisor",
    completedAt: null,
    createdAt: "2026-03-25 09:20",
  },
  {
    id: 4,
    transferNumber: "TRF-2026-00004",
    fromLocation: "D-02",
    toLocation: "D-01",
    item: { sku: "SSD-WD-BN-1T", name: "WD Black SN850X 1TB" },
    quantity: 12,
    reason: "DAMAGE",
    status: "PENDING",
    initiatedBy: "Tom Staff",
    approvedBy: null,
    completedAt: null,
    createdAt: "2026-03-25 10:00",
  },
  {
    id: 5,
    transferNumber: "TRF-2026-00005",
    fromLocation: "A-04",
    toLocation: "A-03",
    item: { sku: "GPU-AS-4080-16G", name: "ASUS ROG RTX 4080 16GB" },
    quantity: 3,
    reason: "AUDIT",
    status: "PENDING",
    initiatedBy: "Lisa Staff",
    approvedBy: null,
    completedAt: null,
    createdAt: "2026-03-25 10:30",
  },
];

const statusConfig = {
  PENDING: { label: "Pending", bg: "bg-amber-50", text: "text-amber-600", dot: "bg-amber-500", icon: "⏳" },
  APPROVED: { label: "Approved", bg: "bg-teal-50", text: "text-teal-600", dot: "bg-teal-500", icon: "✓" },
  IN_PROGRESS: { label: "In Progress", bg: "bg-cyan-50", text: "text-cyan-600", dot: "bg-cyan-500", icon: "⚙️" },
  COMPLETED: { label: "Completed", bg: "bg-emerald-50", text: "text-emerald-600", dot: "bg-emerald-500", icon: "✓✓" },
};

const reasonLabels = {
  REBALANCE: "Rebalance",
  CONSOLIDATION: "Consolidation",
  DAMAGE: "Damage",
  AUDIT: "Audit",
  RELOCATION: "Relocation",
  OTHER: "Other",
};

export default function TransferPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    fromLocation: "",
    toLocation: "",
    item: "",
    quantity: "",
    reason: "REBALANCE",
  });

  const statuses = ["All", "PENDING", "APPROVED", "IN_PROGRESS", "COMPLETED"];

  const filtered = transfersData.filter((t) => {
    const matchSearch =
      t.transferNumber.toLowerCase().includes(search.toLowerCase()) ||
      t.item.name.toLowerCase().includes(search.toLowerCase()) ||
      t.fromLocation.toLowerCase().includes(search.toLowerCase()) ||
      t.toLocation.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleCreateTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fromLocation || !formData.toLocation || !formData.item || !formData.quantity) {
      toast.error("Please fill in all fields");
      return;
    }
    if (formData.fromLocation === formData.toLocation) {
      toast.error("Source and destination locations must be different");
      return;
    }
    toast.success(`Transfer TRF-2026-00006 created and sent for approval!`);
    setShowCreateModal(false);
    setFormData({ fromLocation: "", toLocation: "", item: "", quantity: "", reason: "REBALANCE" });
  };

  const handleApproveTransfer = (id: number) => {
    toast.success(`Transfer approved! Ready to execute.`);
  };

  const handleCompleteTransfer = (id: number) => {
    toast.success(`Transfer completed! Stock moved successfully.`);
  };

  return (
    <DashboardLayout title="Stock Transfer Management">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Transfers", value: transfersData.length.toString(), icon: "📦" },
          { label: "Pending Approval", value: transfersData.filter((t) => t.status === "PENDING").length.toString(), icon: "⏳" },
          { label: "In Progress", value: transfersData.filter((t) => t.status === "IN_PROGRESS").length.toString(), icon: "⚙️" },
          { label: "Completed", value: transfersData.filter((t) => t.status === "COMPLETED").length.toString(), icon: "✓" },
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

      {/* Toolbar */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-4 flex flex-wrap gap-3">
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 flex-1 min-w-[200px]">
          <Search size={14} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search transfer #, item, location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-sm text-gray-700 placeholder-gray-400 focus:outline-none w-full"
          />
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-1 p-1 rounded-lg border border-gray-200 bg-gray-50">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                statusFilter === s ? "text-white shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
              style={statusFilter === s ? { background: BRAND } : {}}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Create button */}
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-white text-sm font-medium transition-all hover:opacity-90"
          style={{ background: BRAND }}
        >
          <Plus size={14} />
          New Transfer
        </button>

        {/* Export */}
        <button
          onClick={() => toast.info("Export feature coming soon")}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <Download size={14} />
          Export
        </button>
      </div>

      {/* Transfer List */}
      <div className="space-y-3">
        {filtered.map((transfer) => {
          const sc = statusConfig[transfer.status as keyof typeof statusConfig];
          const reasonLabel = reasonLabels[transfer.reason as keyof typeof reasonLabels];

          return (
            <div key={transfer.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="p-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-gray-900 font-mono">{transfer.transferNumber}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sc.bg} ${sc.text}`}>
                        {sc.icon} {sc.label}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-medium">
                        {reasonLabel}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">Created {transfer.createdAt}</p>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical size={16} />
                  </button>
                </div>

                {/* Transfer Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3 pb-3 border-b border-gray-100">
                  {/* From Location */}
                  <div>
                    <p className="text-xs text-gray-500 mb-1">From Location</p>
                    <p className="text-sm font-bold text-gray-900">{transfer.fromLocation}</p>
                  </div>

                  {/* Arrow */}
                  <div className="flex items-center justify-center">
                    <ArrowRight size={16} className="text-gray-300" />
                  </div>

                  {/* To Location */}
                  <div>
                    <p className="text-xs text-gray-500 mb-1">To Location</p>
                    <p className="text-sm font-bold text-gray-900">{transfer.toLocation}</p>
                  </div>
                </div>

                {/* Item & Quantity */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3 pb-3 border-b border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Item</p>
                    <p className="text-sm font-medium text-gray-900">{transfer.item.name}</p>
                    <p className="text-xs text-gray-500 font-mono mt-0.5">{transfer.item.sku}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Quantity</p>
                    <p className="text-2xl font-bold text-gray-900 font-mono">×{transfer.quantity}</p>
                  </div>
                </div>

                {/* Approval & Completion Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs mb-3">
                  <div>
                    <p className="text-gray-500 mb-0.5">Initiated by</p>
                    <p className="font-medium text-gray-700">{transfer.initiatedBy}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-0.5">Approved by</p>
                    <p className="font-medium text-gray-700">{transfer.approvedBy || "—"}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-0.5">Completed</p>
                    <p className="font-medium text-gray-700">{transfer.completedAt || "—"}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  {transfer.status === "PENDING" && (
                    <>
                      <button
                        onClick={() => handleApproveTransfer(transfer.id)}
                        className="flex-1 px-3 py-2 rounded-lg text-white text-sm font-medium transition-all hover:opacity-90"
                        style={{ background: BRAND }}
                      >
                        <CheckCircle2 size={14} className="inline mr-1" />
                        Approve
                      </button>
                      <button
                        onClick={() => toast.info("Transfer cancelled")}
                        className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  {transfer.status === "APPROVED" && (
                    <button
                      onClick={() => handleCompleteTransfer(transfer.id)}
                      className="flex-1 px-3 py-2 rounded-lg text-white text-sm font-medium transition-all hover:opacity-90"
                      style={{ background: BRAND }}
                    >
                      <Clock size={14} className="inline mr-1" />
                      Mark as In Progress
                    </button>
                  )}
                  {transfer.status === "IN_PROGRESS" && (
                    <button
                      onClick={() => handleCompleteTransfer(transfer.id)}
                      className="flex-1 px-3 py-2 rounded-lg text-white text-sm font-medium transition-all hover:opacity-90"
                      style={{ background: BRAND }}
                    >
                      <CheckCircle2 size={14} className="inline mr-1" />
                      Mark as Completed
                    </button>
                  )}
                  {transfer.status === "COMPLETED" && (
                    <button
                      onClick={() => toast.info("View transfer details")}
                      className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      View Details
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
          <AlertCircle size={32} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-400 text-sm">No transfers found matching your filters</p>
        </div>
      )}

      {/* Create Transfer Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "Sora, sans-serif" }}>
                Create Transfer Request
              </h2>

              <form onSubmit={handleCreateTransfer} className="space-y-4">
                {/* From Location */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">From Location</label>
                  <select
                    value={formData.fromLocation}
                    onChange={(e) => setFormData({ ...formData, fromLocation: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2"
                    style={{ "--tw-ring-color": `${BRAND_HEX}40` } as React.CSSProperties}
                  >
                    <option value="">Select location...</option>
                    {["A-01", "A-02", "A-03", "A-04", "B-01", "B-02", "B-03", "B-04", "C-01", "C-02", "C-03", "D-01", "D-02"].map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* To Location */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">To Location</label>
                  <select
                    value={formData.toLocation}
                    onChange={(e) => setFormData({ ...formData, toLocation: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2"
                    style={{ "--tw-ring-color": `${BRAND_HEX}40` } as React.CSSProperties}
                  >
                    <option value="">Select location...</option>
                    {["A-01", "A-02", "A-03", "A-04", "B-01", "B-02", "B-03", "B-04", "C-01", "C-02", "C-03", "D-01", "D-02"].map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Item */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Item</label>
                  <select
                    value={formData.item}
                    onChange={(e) => setFormData({ ...formData, item: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2"
                    style={{ "--tw-ring-color": `${BRAND_HEX}40` } as React.CSSProperties}
                  >
                    <option value="">Select item...</option>
                    <option value="GPU-NV-4090">NVIDIA RTX 4090 24GB</option>
                    <option value="CPU-IN-14900K">Intel Core i9-14900K</option>
                    <option value="RAM-KG-DDR5-32">Kingston Fury DDR5 32GB</option>
                    <option value="SSD-SM-980P-2T">Samsung 980 PRO 2TB</option>
                  </select>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder="Enter quantity"
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2"
                    style={{ "--tw-ring-color": `${BRAND_HEX}40` } as React.CSSProperties}
                  />
                </div>

                {/* Reason */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Reason</label>
                  <select
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2"
                    style={{ "--tw-ring-color": `${BRAND_HEX}40` } as React.CSSProperties}
                  >
                    <option value="REBALANCE">Rebalance</option>
                    <option value="CONSOLIDATION">Consolidation</option>
                    <option value="DAMAGE">Damage</option>
                    <option value="AUDIT">Audit</option>
                    <option value="RELOCATION">Relocation</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                {/* Buttons */}
                <div className="flex gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-3 py-2 rounded-lg text-white text-sm font-medium transition-all hover:opacity-90"
                    style={{ background: BRAND }}
                  >
                    Create Transfer
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
