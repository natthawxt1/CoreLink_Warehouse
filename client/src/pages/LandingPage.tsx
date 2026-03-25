/**
 * LandingPage — Firstcraft WMS
 * Design: Clean Enterprise Light
 * Sections: Navbar, Hero, Stats, Features, IT Hardware Showcase,
 *           How It Works, Integration, Testimonials, CTA, Footer
 */
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import {
  Package, BarChart3, Truck, ArrowRightLeft, ScanLine, FileText,
  ChevronRight, CheckCircle, Menu, X, Zap, Shield, Globe,
  TrendingUp, Boxes, ClipboardList, ArrowRight, Star, Play
} from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663472207761/CB4kzMFNDnCvjNABi25gX3/wms-hero-bg-8FouxgXmoPyPdb63btQZhb.webp";
const DASHBOARD_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663472207761/CB4kzMFNDnCvjNABi25gX3/wms-dashboard-preview-LgccbE6NofohUXyYmqijcY.webp";
const IT_HARDWARE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663472207761/CB4kzMFNDnCvjNABi25gX3/wms-it-hardware-ktKAehKAg8ypAXJV3Uig8f.webp";
const BARCODE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663472207761/CB4kzMFNDnCvjNABi25gX3/wms-barcode-scan-248kSgZcFmqaRWY83VDvfv.webp";
const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663472207761/CB4kzMFNDnCvjNABi25gX3/wms-logo-icon-iyYGkvDBhXzdndYuJG2ZgC.png";

const BRAND = "oklch(0.56 0.22 30)";
const BRAND_DARK = "oklch(0.46 0.22 30)";

const features = [
  {
    icon: Package,
    title: "Stock Entry & Receiving",
    desc: "บันทึกรหัสสินค้า, จำนวน, สถานที่จัดเก็บ และเลขที่เอกสารอย่างแม่นยำตั้งแต่ต้นทาง รองรับ GPU, CPU, RAM และอุปกรณ์ IT ทุกประเภท",
    color: "oklch(0.95 0.04 30)",
    iconColor: BRAND,
    badge: "Core",
  },
  {
    icon: BarChart3,
    title: "Real-time Inventory",
    desc: "ติดตามความเคลื่อนไหวของสินค้าได้ทันที ทราบจำนวนสต็อกที่แท้จริง พร้อมระบบแจ้งเตือนเมื่อสินค้าใกล้หมด",
    color: "oklch(0.93 0.06 200)",
    iconColor: "oklch(0.45 0.18 200)",
    badge: "Live",
  },
  {
    icon: Truck,
    title: "Picking & Shipping",
    desc: "วางแผนเส้นทางหยิบสินค้า (Pick List) ที่สั้นที่สุด และจัดการเอกสารส่งของ (Delivery Note) ได้รวดเร็ว",
    color: "oklch(0.93 0.06 150)",
    iconColor: "oklch(0.4 0.18 150)",
    badge: "Smart",
  },
  {
    icon: ArrowRightLeft,
    title: "Inventory Transfer",
    desc: "บันทึกการย้ายสินค้าข้ามคลังหรือข้ามโซน เพื่อให้ทราบตำแหน่งที่แน่นอนของสินค้าทุกชิ้นตลอดเวลา",
    color: "oklch(0.94 0.05 280)",
    iconColor: "oklch(0.45 0.18 280)",
    badge: "Tracking",
  },
  {
    icon: ScanLine,
    title: "Barcode & QR Code",
    desc: "รองรับการสแกนบาร์โค้ดและ QR Code เพื่อความสะดวกรวดเร็ว รองรับหลายหน่วยนับ: ชิ้น, กล่อง, พาเลท",
    color: "oklch(0.94 0.05 60)",
    iconColor: "oklch(0.5 0.18 60)",
    badge: "UoM",
  },
  {
    icon: FileText,
    title: "Reports & Analytics",
    desc: "สรุปภาพรวมการทำงาน รายงานสินค้าค้างสต็อก และวิเคราะห์ประสิทธิภาพการทำงานด้วยกราฟและชาร์ตที่ชัดเจน",
    color: "oklch(0.93 0.06 320)",
    iconColor: "oklch(0.45 0.18 320)",
    badge: "Insights",
  },
];

const stats = [
  { value: "99.8%", label: "Inventory Accuracy", icon: CheckCircle },
  { value: "3x", label: "Faster Pick & Pack", icon: Zap },
  { value: "Real-time", label: "Stock Visibility", icon: TrendingUp },
  { value: "Multi-UoM", label: "Unit Support", icon: Boxes },
];

const itProducts = [
  { name: "NVIDIA RTX 4090", sku: "GPU-NV-4090-24G", category: "GPU", stock: 47, status: "In Stock", statusColor: "oklch(0.4 0.18 150)" },
  { name: "Intel Core i9-14900K", sku: "CPU-IN-14900K", category: "CPU", stock: 12, status: "Low Stock", statusColor: "oklch(0.5 0.18 60)" },
  { name: "Kingston Fury DDR5 32GB", sku: "RAM-KG-DDR5-32", category: "RAM", stock: 0, status: "Out of Stock", statusColor: BRAND },
  { name: "AMD Ryzen 9 7950X", sku: "CPU-AM-7950X", category: "CPU", stock: 28, status: "In Stock", statusColor: "oklch(0.4 0.18 150)" },
  { name: "ASUS ROG RTX 4080", sku: "GPU-AS-4080-16G", category: "GPU", stock: 8, status: "Low Stock", statusColor: "oklch(0.5 0.18 60)" },
  { name: "Samsung 980 PRO 2TB", sku: "SSD-SM-980P-2T", category: "SSD", stock: 65, status: "In Stock", statusColor: "oklch(0.4 0.18 150)" },
];

const steps = [
  { num: "01", title: "รับสินค้าเข้า", desc: "สแกนบาร์โค้ดหรือ QR Code เพื่อบันทึกสินค้าเข้าระบบพร้อมข้อมูลครบถ้วน", icon: ScanLine },
  { num: "02", title: "จัดเก็บสินค้า", desc: "ระบบแนะนำตำแหน่งจัดเก็บที่เหมาะสม พร้อมอัปเดตแผนผังคลังสินค้าอัตโนมัติ", icon: Boxes },
  { num: "03", title: "บริหารสต็อก", desc: "ติดตามสต็อกแบบ Real-time แจ้งเตือนสินค้าใกล้หมด และจัดการการเคลื่อนย้ายสินค้า", icon: BarChart3 },
  { num: "04", title: "หยิบและจัดส่ง", desc: "สร้าง Pick List อัตโนมัติ พร้อมออกเอกสารส่งของและติดตามสถานะการจัดส่ง", icon: Truck },
];

const integrations = [
  { name: "SAP ERP", logo: "🏢" },
  { name: "Shopify", logo: "🛍️" },
  { name: "WooCommerce", logo: "🛒" },
  { name: "Lazada", logo: "🏪" },
  { name: "Shopee", logo: "🛒" },
  { name: "QuickBooks", logo: "📊" },
];

const testimonials = [
  {
    name: "คุณสมชาย วงศ์ดี",
    role: "Warehouse Manager, TechHub Thailand",
    text: "ระบบ WMS ของ Firstcraft ช่วยให้เราจัดการสต็อก GPU และ CPU ได้แม่นยำขึ้นมาก ลดความผิดพลาดในการหยิบสินค้าได้ถึง 95%",
    rating: 5,
  },
  {
    name: "คุณวิภา ทองดี",
    role: "Operations Director, IT Warehouse Co.",
    text: "Real-time inventory tracking ทำให้เราทราบสถานะสต็อกทันที ไม่ต้องรอรายงานสิ้นวัน ประหยัดเวลาได้มาก",
    rating: 5,
  },
  {
    name: "คุณประเสริฐ ใจดี",
    role: "Logistics Manager, Component Plus",
    text: "ระบบ Barcode scanning รองรับ RAM และ SSD ได้ดีมาก การรับสินค้าเข้าเร็วขึ้น 3 เท่าเมื่อเทียบกับระบบเดิม",
    rating: 5,
  },
];

export default function LandingPage() {
  const [, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* ── NAVBAR ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid oklch(0.92 0.004 240)" : "none",
          boxShadow: scrolled ? "0 1px 12px oklch(0 0 0 / 0.06)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => scrollTo("hero")}>
              <div className="w-8 h-8 rounded-lg overflow-hidden">
                <img src={LOGO_URL} alt="Firstcraft WMS" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="font-bold text-gray-900 text-sm" style={{ fontFamily: 'Sora, sans-serif' }}>Firstcraft</span>
                <span className="text-xs text-gray-500 block leading-none">WMS Platform</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {[["features", "Features"], ["how-it-works", "How It Works"], ["products", "Products"], ["integrations", "Integrations"]].map(([id, label]) => (
                <button key={id} onClick={() => scrollTo(id)}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                  {label}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => setLocation("/login")}
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors px-3 py-1.5"
              >
                Sign In
              </button>
              <button
                onClick={() => setLocation("/login")}
                className="text-sm font-semibold text-white px-4 py-2 rounded-lg transition-all hover:opacity-90 shadow-sm"
                style={{ background: BRAND }}
              >
                Get Started
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-600 hover:text-gray-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
            {[["features", "Features"], ["how-it-works", "How It Works"], ["products", "Products"], ["integrations", "Integrations"]].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)}
                className="block w-full text-left text-sm font-medium text-gray-700 py-2">
                {label}
              </button>
            ))}
            <button
              onClick={() => setLocation("/login")}
              className="w-full text-sm font-semibold text-white py-2.5 rounded-lg mt-2"
              style={{ background: BRAND }}
            >
              Get Started Free
            </button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img src={HERO_BG} alt="Warehouse" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{
            background: "linear-gradient(105deg, oklch(0.12 0.02 240 / 0.88) 0%, oklch(0.15 0.02 240 / 0.75) 50%, oklch(0.1 0.02 240 / 0.6) 100%)"
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
                style={{ background: "oklch(0.56 0.22 30 / 0.2)", color: "oklch(0.85 0.1 30)", border: "1px solid oklch(0.56 0.22 30 / 0.3)" }}>
                <Zap size={11} />
                Firstcraft Digital Solution
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5"
                style={{ fontFamily: 'Sora, sans-serif' }}>
                Warehouse<br />
                <span style={{ color: "oklch(0.78 0.15 30)" }}>Management</span><br />
                System
              </h1>

              <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
                ระบบจัดการคลังสินค้าอัจฉริยะสำหรับ IT Hardware — GPU, CPU, RAM และอุปกรณ์เทคโนโลยีทุกประเภท
                ด้วยการติดตามแบบ Real-time และระบบบาร์โค้ด/QR Code
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <button
                  onClick={() => setLocation("/login")}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90 shadow-lg"
                  style={{ background: BRAND }}
                >
                  เริ่มใช้งานฟรี
                  <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => setLocation("/dashboard")}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all border"
                  style={{ background: "rgba(255,255,255,0.1)", color: "white", borderColor: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}
                >
                  <Play size={14} />
                  ดู Demo
                </button>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap gap-5">
                {[
                  { icon: Shield, text: "2FA Security" },
                  { icon: Zap, text: "Real-time Sync" },
                  { icon: Globe, text: "ERP Integration" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-1.5 text-gray-400 text-sm">
                    <Icon size={14} style={{ color: "oklch(0.75 0.1 30)" }} />
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Dashboard Preview */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                  style={{ transform: "perspective(1000px) rotateY(-5deg) rotateX(2deg)" }}>
                  <img src={DASHBOARD_IMG} alt="WMS Dashboard" className="w-full" />
                </div>
                {/* Floating stat cards */}
                <div className="absolute -bottom-4 -left-6 bg-white rounded-xl shadow-lg p-3 border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "oklch(0.95 0.04 30)" }}>
                      <TrendingUp size={16} style={{ color: BRAND }} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Today's Received</p>
                      <p className="text-sm font-bold text-gray-900" style={{ fontFamily: 'IBM Plex Mono, monospace' }}>+247 items</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-3 border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "oklch(0.5 0.2 150)" }} />
                    <span className="text-xs font-medium text-gray-700">Live Tracking</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">1,284 items tracked</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-12 border-b border-gray-100" style={{ background: "oklch(0.98 0.003 240)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{ background: "oklch(0.95 0.04 30)" }}>
                  <Icon size={20} style={{ color: BRAND }} />
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-0.5" style={{ fontFamily: 'Sora, sans-serif' }}>{value}</p>
                <p className="text-sm text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
              style={{ background: "oklch(0.95 0.04 30)", color: BRAND }}>
              <Package size={11} />
              Core Features
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
              ฟีเจอร์ครบครันสำหรับ<br />
              <span style={{ color: BRAND }}>IT Hardware Warehouse</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              ระบบ WMS ที่ออกแบบมาเฉพาะสำหรับการจัดการสินค้าประเภท IT Hardware
              ด้วยฟีเจอร์ที่ครอบคลุมทุกขั้นตอนการทำงานในคลังสินค้า
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title}
                className="group p-6 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all duration-200 hover:shadow-md cursor-default"
                style={{ background: "white" }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: f.color }}>
                    <f.icon size={20} style={{ color: f.iconColor }} />
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{ background: f.color, color: f.iconColor }}>
                    {f.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2" style={{ fontFamily: 'Sora, sans-serif' }}>
                  {f.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-20" style={{ background: "oklch(0.97 0.004 240)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
                style={{ background: "oklch(0.95 0.04 30)", color: BRAND }}>
                <ClipboardList size={11} />
                Workflow
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
                วิธีการทำงาน<br />
                <span style={{ color: BRAND }}>4 ขั้นตอนง่ายๆ</span>
              </h2>
              <p className="text-gray-500 mb-10">
                ระบบ WMS ของ Firstcraft ออกแบบมาให้ใช้งานง่าย ตั้งแต่การรับสินค้าเข้าจนถึงการจัดส่ง
              </p>

              <div className="space-y-6">
                {steps.map((step, i) => (
                  <div key={step.num} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm"
                      style={{
                        background: i === 0 ? BRAND : "white",
                        color: i === 0 ? "white" : "oklch(0.6 0.01 240)",
                        border: i === 0 ? "none" : "2px solid oklch(0.9 0.005 240)",
                        fontFamily: 'IBM Plex Mono, monospace',
                      }}>
                      {step.num}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1" style={{ fontFamily: 'Sora, sans-serif' }}>{step.title}</h3>
                      <p className="text-sm text-gray-500">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Barcode scan image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img src={BARCODE_IMG} alt="Barcode Scanning" className="w-full" />
              </div>
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "oklch(0.95 0.04 30)" }}>
                    <ScanLine size={20} style={{ color: BRAND }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Scanned Item</p>
                    <p className="text-sm font-bold text-gray-900">NVIDIA GeForce RTX 4090</p>
                    <p className="text-xs font-mono text-gray-500">SKU: GPU-NV-4090-24G | Zone: A-12</p>
                  </div>
                  <div className="ml-auto">
                    <span className="wms-badge-success">✓ Received</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IT HARDWARE SHOWCASE ── */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Product table */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
                style={{ background: "oklch(0.95 0.04 30)", color: BRAND }}>
                <Boxes size={11} />
                IT Hardware Inventory
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
                จัดการสินค้า IT<br />
                <span style={{ color: BRAND }}>ทุกประเภทในที่เดียว</span>
              </h2>
              <p className="text-gray-500 mb-8">
                รองรับสินค้า IT Hardware ทุกประเภท ตั้งแต่ GPU, CPU, RAM, SSD จนถึงอุปกรณ์เครือข่าย
              </p>

              {/* Mini inventory table */}
              <div className="rounded-xl border border-gray-100 overflow-hidden shadow-sm">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-600">PRODUCT INVENTORY</span>
                  <span className="text-xs text-gray-400">Live Data</span>
                </div>
                <div className="divide-y divide-gray-50">
                  {itProducts.map((p) => (
                    <div key={p.sku} className="px-4 py-3 flex items-center gap-3 hover:bg-gray-50/50 transition-colors">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                        style={{ background: "oklch(0.95 0.04 30)", color: BRAND }}>
                        {p.category.slice(0, 2)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{p.name}</p>
                        <p className="text-xs text-gray-400 font-mono">{p.sku}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-gray-900 font-mono">{p.stock}</p>
                        <p className="text-xs" style={{ color: p.statusColor }}>{p.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 text-center">
                  <button
                    onClick={() => setLocation("/dashboard")}
                    className="text-xs font-medium transition-colors flex items-center gap-1 mx-auto"
                    style={{ color: BRAND }}
                  >
                    View Full Inventory <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </div>

            {/* IT Hardware image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img src={IT_HARDWARE_IMG} alt="IT Hardware" className="w-full" />
              </div>
              <div className="absolute top-4 right-4 bg-white rounded-xl shadow-lg p-3 border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Categories Supported</p>
                <div className="flex flex-wrap gap-1">
                  {["GPU", "CPU", "RAM", "SSD", "NVMe", "Server"].map((cat) => (
                    <span key={cat} className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{ background: "oklch(0.95 0.04 30)", color: BRAND }}>
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INTEGRATIONS ── */}
      <section id="integrations" className="py-20" style={{ background: "oklch(0.97 0.004 240)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
            style={{ background: "oklch(0.95 0.04 30)", color: BRAND }}>
            <Globe size={11} />
            Integrations
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
            เชื่อมต่อกับระบบที่คุณใช้อยู่
          </h2>
          <p className="text-gray-500 mb-12 max-w-xl mx-auto">
            รองรับการเชื่อมต่อกับ ERP, E-commerce และระบบบัญชีชั้นนำ เพื่อการทำงานที่ไร้รอยต่อ
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {integrations.map((int) => (
              <div key={int.name}
                className="flex items-center gap-2.5 px-5 py-3 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <span className="text-xl">{int.logo}</span>
                <span className="text-sm font-medium text-gray-700">{int.name}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-400 mt-6">+ รองรับ REST API และ Webhook สำหรับการเชื่อมต่อกับระบบอื่นๆ</p>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: 'Sora, sans-serif' }}>
              ลูกค้าของเราพูดถึง Firstcraft WMS
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="oklch(0.75 0.15 60)" style={{ color: "oklch(0.75 0.15 60)" }} />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold"
                    style={{ background: BRAND }}>
                    {t.name.charAt(2)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 relative overflow-hidden"
        style={{ background: "oklch(0.18 0.025 240)" }}>
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, oklch(0.56 0.22 30 / 0.3) 0%, transparent 60%),
              radial-gradient(circle at 70% 50%, oklch(0.4 0.15 240 / 0.2) 0%, transparent 60%)`,
          }} />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
            พร้อมเริ่มต้นใช้งาน<br />
            <span style={{ color: "oklch(0.78 0.15 30)" }}>Firstcraft WMS แล้วหรือยัง?</span>
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            เพิ่มประสิทธิภาพการจัดการคลังสินค้า IT Hardware ของคุณวันนี้
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => setLocation("/login")}
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl text-white font-semibold text-sm transition-all hover:opacity-90 shadow-lg"
              style={{ background: BRAND }}
            >
              เริ่มใช้งานฟรี
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => setLocation("/dashboard")}
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all border"
              style={{ color: "white", borderColor: "rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.05)" }}
            >
              ดู Dashboard Demo
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg overflow-hidden">
                <img src={LOGO_URL} alt="Firstcraft WMS" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="font-bold text-gray-900 text-sm" style={{ fontFamily: 'Sora, sans-serif' }}>Firstcraft Digital Solution</span>
                <span className="text-xs text-gray-500 block">WMS Platform for IT Hardware</span>
              </div>
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <button onClick={() => scrollTo("features")} className="hover:text-gray-900 transition-colors">Features</button>
              <button onClick={() => scrollTo("how-it-works")} className="hover:text-gray-900 transition-colors">How It Works</button>
              <button onClick={() => setLocation("/login")} className="hover:text-gray-900 transition-colors">Login</button>
            </div>
            <p className="text-xs text-gray-400">© 2025 Firstcraft Digital Solution. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
