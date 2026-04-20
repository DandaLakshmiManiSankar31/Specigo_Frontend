import SectionHeader from "../ui-custom/SectionHeader";

export default function UploadImageSection() {
  return (
    <div className="bg-white rounded border border-gray-200 mb-3">
      <SectionHeader number="6" title="Upload Image" />
      <div className="p-4">
        <div className="border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center py-10 bg-gray-50">
          <div className="flex items-center gap-2 mb-2">
            <div className="relative">
              <svg className="w-12 h-10 text-gray-300" viewBox="0 0 60 50" fill="none">
                <rect x="2" y="8" width="36" height="28" rx="3" fill="#e5e7eb" stroke="#d1d5db" strokeWidth="1.5"/>
                <rect x="10" y="4" width="36" height="28" rx="3" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1.5"/>
                <rect x="18" y="12" width="36" height="28" rx="3" fill="#f9fafb" stroke="#d1d5db" strokeWidth="1.5"/>
                <circle cx="26" cy="22" r="4" fill="#d1d5db"/>
                <path d="M18 36l8-8 6 6 4-4 8 8" stroke="#d1d5db" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-1">
            Drag & drop the image & files
          </p>
          <p className="text-xs text-gray-400">
            or <span className="text-[#00bcd4] cursor-pointer hover:underline">Browse</span> file on your computer
          </p>
        </div>
      </div>
    </div>
  );
}
