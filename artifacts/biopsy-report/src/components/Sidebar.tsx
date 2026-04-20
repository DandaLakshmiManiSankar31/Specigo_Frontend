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
    <div className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-200 ${collapsed ? "w-14" : "w-48"}`}>
      <div className="flex items-center justify-between p-3 border-b border-gray-100">
        {!collapsed && (
          <div className="flex items-center gap-1">
            <span className="text-[#6d4fc7] font-bold text-lg leading-none">theranize</span>
            <sup className="text-[10px] text-gray-400 font-normal">TM</sup>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded hover:bg-gray-100 text-gray-500"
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
                ? "bg-[#f0edfc] text-[#6d4fc7] font-medium border-r-2 border-[#6d4fc7]"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <item.icon className={`w-4 h-4 flex-shrink-0 ${item.active ? "text-[#6d4fc7]" : "text-gray-500"}`} />
            {!collapsed && (
              <>
                <span className="flex-1 truncate">{item.label}</span>
                {item.hasChildren && <ChevronRight className="w-3 h-3 text-gray-400" />}
              </>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}
