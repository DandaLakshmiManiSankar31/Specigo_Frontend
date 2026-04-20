import SectionHeader from "../ui-custom/SectionHeader";
import RichTextEditor from "../ui-custom/RichTextEditor";
import SaveButton from "../ui-custom/SaveButton";

export default function MicroscopySection() {
  return (
    <div className="bg-white rounded border border-gray-200 mb-3">
      <SectionHeader
        number="3"
        title="Microscopy"
        showDropdown
        dropdownValue="Sample Site"
      />
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Microscopy Findings</span>
          <button className="text-xs border border-gray-200 rounded px-3 py-1 text-gray-600 hover:bg-gray-50">Insert Template</button>
        </div>
        <RichTextEditor placeholder="Enter the Macroscopy findings or enter by selecting the template" />

        <div className="mt-4 mb-2">
          <span className="text-sm font-medium text-gray-700">Microscopy Impression</span>
        </div>
        <RichTextEditor placeholder="Enter the Macroscopy findings or enter by selecting the template" />

        <div className="flex justify-end mt-4">
          <SaveButton />
        </div>
      </div>
    </div>
  );
}
