import { Bell, Settings, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1 text-sm text-gray-600 border border-gray-200 rounded px-2 py-1 hover:bg-gray-50">
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>
      </div>
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1 text-sm text-gray-600 border border-gray-200 rounded px-2 py-1 hover:bg-gray-50">
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Previous Patient</span>
        </button>
        <span className="text-xs text-gray-500">2 of 25</span>
        <button className="flex items-center gap-1 text-sm text-gray-600 border border-gray-200 rounded px-2 py-1 hover:bg-gray-50">
          <span>Next Patient</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
        <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded">
          <Bell className="w-4 h-4" />
        </button>
        <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded">
          <Settings className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 pl-2">
          <div className="w-7 h-7 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold overflow-hidden">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=MasabFurkan"
              alt="avatar"
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-medium text-gray-700">Masab Furkan</span>
            <span className="text-[10px] text-gray-400">Male, 21 Nov</span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
        </div>
      </div>
    </div>
  );
}
