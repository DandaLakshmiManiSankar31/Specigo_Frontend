import { useState } from "react";
import SectionHeader from "../ui-custom/SectionHeader";
import RichTextEditor from "../ui-custom/RichTextEditor";
import SaveButton from "../ui-custom/SaveButton";
import SelectField from "../ui-custom/SelectField";

const receivedByOptions = ["Auto populate by the accession name", "Dr. Smith", "Dr. Jones"];
const selectOptions = ["Option 1", "Option 2", "Option 3"];

const stains = [
  { id: 1, name: "Hematoxyline & eosin (H&E)", count: 1, pinned: true },
];

export default function GrossAppearance() {
  const [stainList, setStainList] = useState(stains);

  const updateCount = (id: number, delta: number) => {
    setStainList((prev) =>
      prev.map((s) => s.id === id ? { ...s, count: Math.max(1, s.count + delta) } : s)
    );
  };

  return (
    <>
      <div className="bg-white rounded border border-gray-200 mb-3">
        <SectionHeader
          number="2"
          title="Gross Appearance"
          showDropdown
          dropdownValue="Sample Site"
        />
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Macroscopy Findings</span>
            <button className="text-xs border border-gray-200 rounded px-3 py-1 text-gray-600 hover:bg-gray-50">Insert Template</button>
          </div>
          <RichTextEditor placeholder="Enter the Macroscopy findings or enter by selecting the template" />

          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-700">Histo Tracking</h3>
              <span className="text-xs text-amber-600 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                Disclaimer: This Selected will not be included in the final report only for the internal use.
              </span>
            </div>
            <div className="grid grid-cols-4 gap-3 mb-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Received By</label>
                <SelectField placeholder="Auto populate by the accession name" options={receivedByOptions} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Fixed By</label>
                <SelectField placeholder="Select" options={selectOptions} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Grossing Done By</label>
                <SelectField placeholder="Select" options={selectOptions} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Grossing Assisted By</label>
                <SelectField placeholder="Select" options={selectOptions} />
              </div>
            </div>
            <div className="grid grid-cols-5 gap-3 mb-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Processed On</label>
                <div className="relative">
                  <input type="text" placeholder="Select date" className="w-full border border-gray-200 rounded px-3 py-1.5 text-sm text-gray-600 pr-8 focus:outline-none focus:ring-1 focus:ring-[#00bcd4]" />
                  <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Embedded By</label>
                <SelectField placeholder="Select" options={selectOptions} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Sectioned By</label>
                <SelectField placeholder="Select" options={selectOptions} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Stained By</label>
                <SelectField placeholder="Select" options={selectOptions} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Labelled By</label>
                <SelectField placeholder="Select" options={selectOptions} />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-700">Stain Details</h3>
              <span className="text-xs text-amber-600 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                Disclaimer: This Selected will not be included in the final report only for the internal use.
              </span>
            </div>
            <div className="border border-gray-200 rounded overflow-hidden mb-3">
              <div className="grid grid-cols-[32px_1fr_180px_120px] text-xs text-gray-500 bg-gray-50 px-3 py-2 border-b border-gray-200">
                <span></span>
                <span>Stains</span>
                <span>No. of slides/blocks</span>
                <span>Repeat slide | Pin | Remove</span>
              </div>
              {stainList.map((stain) => (
                <div key={stain.id} className="grid grid-cols-[32px_1fr_180px_120px] items-center px-3 py-2 bg-cyan-50 border-b border-gray-100">
                  <span className="text-xs text-gray-500">{stain.id}.</span>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-[#00bcd4] rounded-sm flex-shrink-0" />
                    <input
                      type="text"
                      defaultValue={stain.name}
                      className="flex-1 border border-gray-200 rounded px-2 py-1 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#00bcd4]"
                    />
                  </div>
                  <div className="flex items-center gap-2 pl-4">
                    <button onClick={() => updateCount(stain.id, -1)} className="w-5 h-5 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                    </button>
                    <span className="w-6 text-center text-sm">{stain.count}</span>
                    <button onClick={() => updateCount(stain.id, 1)} className="w-5 h-5 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    </button>
                  </div>
                  <div className="flex items-center gap-1 pl-2">
                    <button className="w-6 h-6 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                      <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                    </button>
                    <button className={`w-6 h-6 rounded border flex items-center justify-center ${stain.pinned ? "border-[#00bcd4] bg-[#00bcd4]" : "border-gray-200 hover:bg-gray-50"}`}>
                      <svg className={`w-3.5 h-3.5 ${stain.pinned ? "text-white" : "text-gray-500"}`} fill="currentColor" viewBox="0 0 24 24"><path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z"/></svg>
                    </button>
                    <button className="w-6 h-6 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                      <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end mb-3">
              <button className="flex items-center gap-1 text-xs text-[#00bcd4] border border-[#00bcd4] rounded px-3 py-1.5 hover:bg-cyan-50">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                Add Stain
              </button>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-600 mb-3 p-2 border border-gray-100 rounded bg-gray-50">
              <span className="font-medium">Slide Submitted</span>
              <div className="flex items-center gap-2 text-gray-500">
                <span>Date & time of the last processing:</span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><line x1="3" y1="10" x2="21" y2="10" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/></svg>
                  04/12/25
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2"/></svg>
                  10:00 AM
                </span>
              </div>
            </div>
            <div className="text-xs text-gray-600 mb-3 px-2">
              Hematoxyline & eosin (H&E) : 4 Slide
            </div>
          </div>

          <div className="mb-3">
            <label className="block text-xs text-gray-500 mb-1">Note</label>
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
    </>
  );
}
