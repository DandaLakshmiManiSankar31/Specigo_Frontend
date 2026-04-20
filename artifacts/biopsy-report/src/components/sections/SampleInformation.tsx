import { useState } from "react";
import { Plus, Minus, X, Info } from "lucide-react";
import SectionHeader from "../ui-custom/SectionHeader";
import SelectField from "../ui-custom/SelectField";
import SaveButton from "../ui-custom/SaveButton";

export default function SampleInformation() {
  const [containers, setContainers] = useState(1);

  return (
    <div className="bg-white rounded border border-gray-200 mb-3">
      <SectionHeader number="1" title="Sample Information" />
      <div className="p-4">
        <div className="mb-3">
          <label className="block text-xs text-gray-500 mb-1">Specimen</label>
          <input
            type="text"
            defaultValue="Specimen Auto populated from AD"
            readOnly
            className="w-full border border-gray-200 rounded px-3 py-1.5 text-sm text-gray-700 bg-gray-50"
          />
        </div>
        <div className="grid grid-cols-4 gap-3 mb-3">
          <div>
            <label className="block text-xs text-gray-500 mb-1">
              Sample Site <span className="text-red-500">*</span>
              <span className="text-gray-400 ml-1">(For indexing)</span>
            </label>
            <SelectField placeholder="Select" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Procedure</label>
            <SelectField placeholder="Select" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Laterality</label>
            <SelectField placeholder="Select" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">
              No. of Containers <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setContainers(Math.max(1, containers - 1))}
                className="w-6 h-6 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-50"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="w-8 text-center text-sm font-medium">{containers}</span>
              <button
                onClick={() => setContainers(containers + 1)}
                className="w-6 h-6 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-50"
              >
                <Plus className="w-3 h-3" />
              </button>
              <button className="w-6 h-6 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-50 ml-1">
                <X className="w-3 h-3 text-gray-400" />
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-end mb-3">
          <button className="flex items-center gap-1 text-xs text-[#00bcd4] border border-[#00bcd4] rounded px-2 py-1 hover:bg-cyan-50">
            <Plus className="w-3 h-3" />
            Add sample site
          </button>
        </div>
        <div className="mb-3">
          <label className="flex items-center gap-1 text-xs text-gray-500 mb-1">
            Clinical Findings
            <Info className="w-3 h-3 text-gray-400" />
          </label>
          <textarea
            placeholder="Enter"
            className="w-full border border-gray-200 rounded px-3 py-2 text-sm resize-none h-16 focus:outline-none focus:ring-1 focus:ring-[#00bcd4]"
          />
        </div>
        <div className="flex justify-end">
          <SaveButton />
        </div>
      </div>
    </div>
  );
}
