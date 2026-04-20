import SectionHeader from "../ui-custom/SectionHeader";
import SelectField from "../ui-custom/SelectField";
import SaveButton from "../ui-custom/SaveButton";

export default function ForIndexingSection() {
  return (
    <div className="bg-white rounded border border-gray-200 mb-3">
      <SectionHeader
        number="4"
        title="For Indexing"
        showDropdown
        dropdownValue="Sample Site"
        disclaimer="Disclaimer: This section will not be included in the final report, only for internal use."
      />
      <div className="p-4">
        <div className="grid grid-cols-4 gap-3 mb-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Diagnosis Category</label>
            <SelectField placeholder="Select" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Histologic Type</label>
            <SelectField placeholder="Select" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Histologic Grade</label>
            <SelectField placeholder="Select" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">pTNM Staging</label>
            <SelectField placeholder="Select" />
          </div>
        </div>
        <div className="flex justify-end">
          <SaveButton />
        </div>
      </div>
    </div>
  );
}
