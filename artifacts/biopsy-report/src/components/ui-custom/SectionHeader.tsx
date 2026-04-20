import { Switch } from "@/components/ui/switch";
import { useState } from "react";

interface SectionHeaderProps {
  number: string;
  title: string;
  withToggle?: boolean;
  dropdownValue?: string;
  showDropdown?: boolean;
  disclaimer?: string;
  rightContent?: React.ReactNode;
}

export default function SectionHeader({
  number,
  title,
  withToggle = false,
  showDropdown = false,
  dropdownValue = "Sample Site",
  disclaimer,
  rightContent,
}: SectionHeaderProps) {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50 border-b border-gray-200 rounded-t">
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-gray-800">
          {number}. {title}
        </span>
        {withToggle && (
          <Switch checked={enabled} onCheckedChange={setEnabled} />
        )}
        {showDropdown && (
          <select className="text-xs border border-gray-200 rounded px-2 py-1 bg-white text-gray-600 ml-2">
            <option>{dropdownValue}</option>
          </select>
        )}
      </div>
      <div className="flex items-center gap-3">
        {disclaimer && (
          <span className="text-xs text-amber-600 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {disclaimer}
          </span>
        )}
        {rightContent}
      </div>
    </div>
  );
}
