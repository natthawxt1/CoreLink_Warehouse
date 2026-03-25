/**
 * PlaceholderPage — Firstcraft WMS
 * Used for features that are coming soon
 */
import DashboardLayout from "@/components/DashboardLayout";
import { Construction } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <DashboardLayout title={title}>
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
          style={{ background: "oklch(0.95 0.04 30)" }}>
          <Construction size={28} style={{ color: "oklch(0.56 0.22 30)" }} />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Sora, sans-serif' }}>
          {title}
        </h2>
        <p className="text-sm text-gray-500 max-w-sm">{description}</p>
        <p className="text-xs text-gray-400 mt-3">This module is under development by your backend team.</p>
      </div>
    </DashboardLayout>
  );
}
