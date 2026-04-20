import SectionHeader from "../ui-custom/SectionHeader";
import SaveButton from "../ui-custom/SaveButton";

export default function CommentsSection() {
  return (
    <div className="bg-white rounded border border-gray-200 mb-3">
      <SectionHeader number="5" title="Comments" />
      <div className="p-4">
        <textarea
          placeholder="Enter"
          className="w-full border border-gray-200 rounded px-3 py-2 text-sm resize-none h-20 focus:outline-none focus:ring-1 focus:ring-[#00bcd4]"
        />
        <div className="flex justify-end mt-3">
          <SaveButton />
        </div>
      </div>
    </div>
  );
}
