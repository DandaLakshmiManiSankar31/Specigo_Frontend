import { useState } from "react";
import SectionHeader from "../ui-custom/SectionHeader";
import SelectField from "../ui-custom/SelectField";
import { Switch } from "@/components/ui/switch";

export default function SecondOpinionSection() {
  const [secondOpinion, setSecondOpinion] = useState(true);
  const [withdrawJoint, setWithdrawJoint] = useState(true);

  return (
    <div className="bg-white rounded border border-gray-200 mb-3">
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50 border-b border-gray-200 rounded-t">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-800">7. Do you want a Second Opinion?</span>
          <Switch checked={secondOpinion} onCheckedChange={setSecondOpinion} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-800">Withdraw from Joint Authorisation</span>
          <Switch checked={withdrawJoint} onCheckedChange={setWithdrawJoint} />
        </div>
      </div>
      {secondOpinion && (
        <div className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <label className="block text-xs text-gray-500 mb-1">
                Select Doctor <span className="text-red-500">*</span>
              </label>
              <SelectField
                placeholder="Dr. Nitin"
                options={["Dr. Nitin", "Dr. Smith", "Dr. Gupta"]}
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs text-gray-500 mb-1">Add Note</label>
              <input
                type="text"
                placeholder="Enter note"
                className="w-full border border-gray-200 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#00bcd4]"
              />
            </div>
            <div className="flex items-end pb-0.5">
              <button className="bg-[#00bcd4] hover:bg-[#00acc1] text-white text-sm font-medium px-5 py-1.5 rounded transition-colors mt-5">
                Send
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="px-4 py-3 border-t border-gray-100 flex justify-end gap-3">
        <button className="bg-[#4caf50] hover:bg-[#43a047] text-white text-sm font-semibold px-8 py-2 rounded transition-colors">
          Approve
        </button>
        <button className="bg-[#e59c1e] hover:bg-[#d48f17] text-white text-sm font-semibold px-6 py-2 rounded transition-colors">
          Interim
        </button>
      </div>
    </div>
  );
}
