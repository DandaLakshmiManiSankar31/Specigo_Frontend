import { useState } from "react";
import {
  LayoutDashboard,
  FlaskConical,
  Settings2,
  User,
  Building2,
  Syringe,
  FileText,
  CreditCard,
  Package,
  Trash2,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: FlaskConical, label: "Test & Parameter", hasChildren: true },
  { icon: Settings2, label: "Lab Configuration", hasChildren: true },
  { icon: User, label: "Patient", hasChildren: true },
  { icon: Building2, label: "Accession Department" },
  { icon: Syringe, label: "Phlebotomist", hasChildren: true },
  { icon: FileText, label: "Report Entry", active: true },
  { icon: CreditCard, label: "Account", hasChildren: true },
  { icon: Package, label: "Stock", hasChildren: true },
  { icon: Trash2, label: "Trash" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={`flex flex-col transition-all duration-200 ${collapsed ? "w-14" : "w-48"}`}
      style={{ background: "#1c2340" }}
    >
      <div className="flex items-center justify-between px-3 py-3 border-b border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-1">
            <TheranizeLogo />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded text-white/50 hover:text-white hover:bg-white/10"
        >
          <ChevronRight className={`w-4 h-4 transition-transform ${collapsed ? "" : "rotate-180"}`} />
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto py-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-2.5 px-3 py-2 text-left text-sm transition-colors ${
              item.active
                ? "bg-[#00bcd4]/20 text-[#00bcd4] border-r-2 border-[#00bcd4]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <item.icon className={`w-4 h-4 flex-shrink-0 ${item.active ? "text-[#00bcd4]" : "text-white/50"}`} />
            {!collapsed && (
              <>
                <span className="flex-1 truncate">{item.label}</span>
                {item.hasChildren && <ChevronRight className="w-3 h-3 text-white/30" />}
              </>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}

function TheranizeLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="6" fill="url(#grad)" />
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        <text x="6" y="23" fontFamily="Georgia, serif" fontSize="18" fontWeight="bold" fill="white">t</text>
      </svg>
      <div className="flex items-start">
        <span className="text-white font-bold text-base leading-none tracking-tight" style={{ fontFamily: "'Georgia', serif", letterSpacing: "-0.5px" }}>
          theranize
        </span>
        <sup className="text-white/40 text-[8px] ml-0.5 mt-0.5">TM</sup>
      </div>
    </div>
  );
}
