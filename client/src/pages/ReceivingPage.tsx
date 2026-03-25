/**
 * ReceivingPage — Firstcraft WMS
 * Stock Entry / Receiving module with form and recent receipts
 */
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { ScanLine, Plus, CheckCircle2, Clock, Package, X } from "lucide-react";
import { toast } from "sonner";

const BRAND = "oklch(0.52 0.18 185)";
const BRAND_HEX = "#1a9b8e";

const recentReceipts = [
  { id: "RCV-0891", po: "PO-2024-0891", date: "24 Mar 2025 10:32", items: 3, totalQty: 47, status: "completed", receiver: "Admin" },
  { id: "RCV-0890", po: "PO-2024-0888", date: "24 Mar 2025 09:15", items: 2, totalQty: 30, status: "completed", receiver: "Admin" },
  { id: "RCV-0889", po: "PO-2024-0885", date: "23 Mar 2025 16:45", items: 5, totalQty: 120, status: "completed", receiver: "Admin" },
  { id: "RCV-0888", po: "PO-2024-0880", date: "23 Mar 2025 14:20", items: 1, totalQty: 15, status: "completed", receiver: "Admin" },
  { id: "RCV-0887", po: "PO-2024-0875", date: "22 Mar 2025 11:00", items: 4, totalQty: 85, status: "completed", receiver: "Admin" },
];

interface ReceiveItem {
  sku: string;
  name: string;
  qty: number;
  unit: string;
  location: string;
}

export default function ReceivingPage() {
  const [poNumber, setPoNumber] = useState("");
  const [supplier, setSupplier] = useState("");
  const [docRef, setDocRef] = useState("");
  const [items, setItems] = useState<ReceiveItem[]>([
    { sku: "", name: "", qty: 1, unit: "pcs", location: "" },
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [scanMode, setScanMode] = useState(false);
  const [scannedCode, setScannedCode] = useState("");

  const addItem = () => {
    setItems([...items, { sku: "", name: "", qty: 1, unit: "pcs", location: "" }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof ReceiveItem, value: string | number) => {
    const updated = [...items];
    (updated[index] as any)[field] = value;
    setItems(updated);
  };

  const handleScan = () => {
    if (!scannedCode) return;
    // Simulate barcode lookup
    const mockLookup: Record<string, { name: string; unit: string }> = {
      "GPU-NV-4090-24G": { name: "NVIDIA GeForce RTX 4090 24GB", unit: "pcs" },
      "CPU-IN-14900K": { name: "Intel Core i9-14900K", unit: "pcs" },
      "RAM-KG-DDR5-32": { name: "Kingston Fury DDR5 32GB", unit: "pcs" },
    };
    const found = mockLookup[scannedCode];
    if (found) {
      setItems([...items, { sku: scannedCode, name: found.name, qty: 1, unit: found.unit, location: "" }]);
      toast.success(`Found: ${found.name}`);
    } else {
      toast.error("SKU not found in system");
    }
    setScannedCode("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!poNumber) { toast.error("Please enter PO Number"); return; }
    if (items.some(i => !i.sku || !i.location)) { toast.error("Please fill all item details"); return; }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Receiving recorded successfully! RCV-0892 created.");
      setPoNumber(""); setSupplier(""); setDocRef("");
      setItems([{ sku: "", name: "", qty: 1, unit: "pcs", location: "" }]);
    }, 1500);
  };

  return (
    <DashboardLayout title="Stock Receiving">
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Left: Receive Form */}
        <div className="lg:col-span-2 space-y-4">
          {/* Scan Mode Toggle */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
                Barcode / QR Scanner
              </h3>
              <button
                onClick={() => setScanMode(!scanMode)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${scanMode ? "text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                style={scanMode ? { background: BRAND } : {}}
              >
                <ScanLine size={13} />
                {scanMode ? "Scanner Active" : "Enable Scanner"}
              </button>
            </div>
            {scanMode && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={scannedCode}
                  onChange={(e) => setScannedCode(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleScan()}
                  placeholder="Scan or type SKU code..."
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2"
                  style={{ "--tw-ring-color": "oklch(0.52 0.18 185 / 0.3)" } as React.CSSProperties}
                  autoFocus
                />
                <button
                  onClick={handleScan}
                  className="px-4 py-2 rounded-lg text-white text-sm font-medium"
                  style={{ background: BRAND }}
                >
                  Add
                </button>
              </div>
            )}
          </div>

          {/* Receive Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
              New Stock Receipt
            </h3>

            {/* Header fields */}
            <div className="grid sm:grid-cols-3 gap-3 mb-5">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">PO Number *</label>
                <input
                  type="text"
                  value={poNumber}
                  onChange={(e) => setPoNumber(e.target.value)}
                  placeholder="PO-2024-XXXX"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 font-mono"
                  style={{ "--tw-ring-color": "oklch(0.52 0.18 185 / 0.3)" } as React.CSSProperties}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Supplier</label>
                <input
                  type="text"
                  value={supplier}
                  onChange={(e) => setSupplier(e.target.value)}
                  placeholder="Supplier name"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2"
                  style={{ "--tw-ring-color": "oklch(0.52 0.18 185 / 0.3)" } as React.CSSProperties}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Document Ref.</label>
                <input
                  type="text"
                  value={docRef}
                  onChange={(e) => setDocRef(e.target.value)}
                  placeholder="Invoice / DN number"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 font-mono"
                  style={{ "--tw-ring-color": "oklch(0.52 0.18 185 / 0.3)" } as React.CSSProperties}
                />
              </div>
            </div>

            {/* Items */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Items to Receive</label>
                <button type="button" onClick={addItem}
                  className="flex items-center gap-1 text-xs font-medium transition-colors"
                  style={{ color: BRAND }}>
                  <Plus size={12} /> Add Item
                </button>
              </div>

              {/* Table header */}
              <div className="grid grid-cols-12 gap-2 px-2 mb-1">
                {["SKU *", "Product Name", "Qty", "Unit", "Location *"].map((h, i) => (
                  <div key={h} className={`text-xs font-medium text-gray-400 ${i === 0 ? "col-span-3" : i === 1 ? "col-span-3" : i === 2 ? "col-span-1" : i === 3 ? "col-span-2" : "col-span-2"}`}>
                    {h}
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {items.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2 items-center p-2 rounded-lg bg-gray-50 border border-gray-100">
                    <input
                      className="col-span-3 px-2 py-1.5 rounded border border-gray-200 bg-white text-xs font-mono focus:outline-none focus:ring-1"
                      style={{ "--tw-ring-color": "oklch(0.52 0.18 185 / 0.3)" } as React.CSSProperties}
                      placeholder="SKU-XXXX"
                      value={item.sku}
                      onChange={(e) => updateItem(idx, "sku", e.target.value)}
                    />
                    <input
                      className="col-span-3 px-2 py-1.5 rounded border border-gray-200 bg-white text-xs focus:outline-none focus:ring-1"
                      style={{ "--tw-ring-color": "oklch(0.52 0.18 185 / 0.3)" } as React.CSSProperties}
                      placeholder="Product name"
                      value={item.name}
                      onChange={(e) => updateItem(idx, "name", e.target.value)}
                    />
                    <input
                      type="number"
                      min={1}
                      className="col-span-1 px-2 py-1.5 rounded border border-gray-200 bg-white text-xs text-center font-mono focus:outline-none focus:ring-1"
                      style={{ "--tw-ring-color": "oklch(0.52 0.18 185 / 0.3)" } as React.CSSProperties}
                      value={item.qty}
                      onChange={(e) => updateItem(idx, "qty", parseInt(e.target.value) || 1)}
                    />
                    <select
                      className="col-span-2 px-2 py-1.5 rounded border border-gray-200 bg-white text-xs focus:outline-none"
                      value={item.unit}
                      onChange={(e) => updateItem(idx, "unit", e.target.value)}
                    >
                      <option value="pcs">pcs</option>
                      <option value="box">box</option>
                      <option value="pallet">pallet</option>
                      <option value="set">set</option>
                    </select>
                    <input
                      className="col-span-2 px-2 py-1.5 rounded border border-gray-200 bg-white text-xs font-mono focus:outline-none focus:ring-1"
                      style={{ "--tw-ring-color": "oklch(0.52 0.18 185 / 0.3)" } as React.CSSProperties}
                      placeholder="A-01"
                      value={item.location}
                      onChange={(e) => updateItem(idx, "location", e.target.value)}
                    />
                    {items.length > 1 && (
                      <button type="button" onClick={() => removeItem(idx)}
                        className="text-gray-400 hover:text-red-400 transition-colors">
                        <X size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
              <button type="button"
                onClick={() => { setItems([{ sku: "", name: "", qty: 1, unit: "pcs", location: "" }]); setPoNumber(""); }}
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                Clear
              </button>
              <button type="submit" disabled={submitting}
                className="flex items-center gap-2 px-5 py-2 rounded-lg text-white text-sm font-semibold transition-all hover:opacity-90"
                style={{ background: submitting ? "oklch(0.7 0.1 30)" : BRAND }}>
                {submitting ? "Saving..." : <><CheckCircle2 size={14} /> Confirm Receipt</>}
              </button>
            </div>
          </form>
        </div>

        {/* Right: Recent Receipts */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>Recent Receipts</h3>
            </div>
            <div className="divide-y divide-gray-50">
              {recentReceipts.map((r) => (
                <div key={r.id} className="px-4 py-3 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold font-mono text-gray-800">{r.id}</span>
                    <span className="text-xs px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-medium">
                      ✓ Done
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 font-mono">{r.po}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Package size={10} />{r.items} items · {r.totalQty} qty</span>
                    <span className="flex items-center gap-1"><Clock size={10} />{r.date.split(" ")[1]} {r.date.split(" ")[2]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Today's Summary</h3>
            <div className="space-y-2">
              {[
                { label: "Receipts Processed", value: "2" },
                { label: "Total Items Received", value: "77" },
                { label: "POs Completed", value: "2" },
                { label: "Pending POs", value: "3" },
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
