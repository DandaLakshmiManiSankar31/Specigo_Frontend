import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import SaveButton from "../ui-custom/SaveButton";

export default function SlidesBlockRetention() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="bg-white rounded border border-gray-200 mb-3">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border-b border-gray-200 rounded-t">
        <span className="text-sm font-semibold text-gray-800">8. Slides &amp; Block Retention</span>
        <Switch checked={enabled} onCheckedChange={setEnabled} />
      </div>
      {enabled && (
        <div className="p-4">
          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Slide Retention</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter"
                  className="flex-1 border border-gray-200 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#00bcd4]"
                />
                <input
                  type="text"
                  placeholder="Cabinet No.-"
                  className="flex-1 border border-gray-200 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#00bcd4]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Block Retention</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter"
                  className="flex-1 border border-gray-200 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#00bcd4]"
                />
                <input
                  type="text"
                  placeholder="Cabinet No.-"
                  className="flex-1 border border-gray-200 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#00bcd4]"
                />
              </div>
            </div>
          </div>
          <div className="mb-3">
            <label className="block text-xs text-gray-500 mb-1">Comment</label>
            <textarea
              placeholder="Enter"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm resize-none h-16 focus:outline-none focus:ring-1 focus:ring-[#00bcd4]"
            />
          </div>
          <div className="flex justify-end">
            <SaveButton />
          </div>
        </div>
      )}
    </div>
  );
}
