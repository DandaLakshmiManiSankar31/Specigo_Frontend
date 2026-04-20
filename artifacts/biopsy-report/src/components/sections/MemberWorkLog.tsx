export default function MemberWorkLog() {
  return (
    <div className="bg-white rounded border border-gray-200 mb-3">
      <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-200 rounded-t">
        <span className="text-sm font-semibold text-gray-800">Member Work log</span>
      </div>
      <div className="p-4">
        <div className="border border-gray-200 rounded p-3 mb-4 text-sm">
          <div className="flex items-center justify-between mb-1.5">
            <div className="text-gray-600">
              <span className="font-medium text-gray-700">Last Saved By:</span>{" "}
              Saved Biopsy C - Mr. Lalit Kumar (Lab Technician)
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span className="font-medium">Date &amp; Time :</span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><line x1="3" y1="10" x2="21" y2="10" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/></svg>
                24/04/25
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2"/></svg>
                02:00 PM
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-gray-600">
              <span className="font-medium text-gray-700">Report Certified By:</span>{" "}
              Certified Biopsy - Mr. Lalit Kumar (Dr Or By The Lab Techician)
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span className="font-medium">Date &amp; Time :</span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><line x1="3" y1="10" x2="21" y2="10" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/></svg>
                24/04/25
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2"/></svg>
                02:00 PM
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-gray-700">Preview Of The Report:</span>
          <button className="flex items-center justify-center w-12 h-12 border border-gray-200 rounded hover:bg-gray-50">
            <div className="flex flex-col items-center">
              <div className="w-8 h-10 bg-white border border-gray-200 rounded-sm flex items-center justify-center relative">
                <div className="absolute top-0 right-0 w-0 h-0 border-l-8 border-b-8 border-l-gray-200 border-b-gray-200 border-t-0 border-r-0" />
                <span className="text-red-600 font-bold text-[10px] mt-2">PDF</span>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
