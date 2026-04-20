import { Info, MapPin } from "lucide-react";

const sampleStatuses = [
  { label: "Biopsy - 5", color: "bg-[#6d4fc7]", code: "678899VBJ6" },
  { label: "Urine", color: "bg-yellow-400", code: "678899VBJ6" },
  { label: "Serum", color: "bg-orange-400", code: "678899VBJ6" },
];

export default function PatientDetails() {
  return (
    <div className="bg-white rounded border border-gray-200 p-3">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Patient Details</span>
      </div>
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
            </svg>
          </div>
          <div>
            <div className="text-[10px] text-gray-400">Patient Name</div>
            <div className="text-sm font-semibold text-gray-800">Mukesh Kumar Sharma</div>
          </div>
        </div>
        <div className="h-8 w-px bg-gray-200" />
        <div>
          <div className="text-[10px] text-gray-400">Age | Gender</div>
          <div className="text-sm font-semibold text-gray-800">35 | Male</div>
        </div>
        <div className="h-8 w-px bg-gray-200" />
        <div>
          <div className="text-[10px] text-gray-400">Patient ID</div>
          <div className="text-sm font-semibold text-gray-800">78549876530248</div>
        </div>
        <div className="h-8 w-px bg-gray-200" />
        <div>
          <div className="text-[10px] text-gray-400">Date of Birth</div>
          <div className="text-sm font-semibold text-gray-800">12 March 1985</div>
        </div>
        <div className="h-8 w-px bg-gray-200" />
        <div>
          <div className="flex items-center gap-1 text-[10px] text-gray-400">
            <span>Referred Doctor</span>
          </div>
          <div className="flex items-center gap-1 text-sm font-semibold text-gray-800">
            Dr. Krishna Gupta
            <Info className="w-3 h-3 text-gray-400" />
          </div>
        </div>
        <div className="h-8 w-px bg-gray-200" />
        <div>
          <div className="text-[10px] text-gray-400">Date & Time of Received sample</div>
          <div className="flex items-center gap-1 text-sm font-semibold text-gray-800">
            <span>07/04/2025</span>
            <span className="text-gray-400 text-xs">07:00 AM</span>
          </div>
        </div>
        <div className="h-8 w-px bg-gray-200" />
        <div>
          <div className="text-[10px] text-gray-400">Report Status</div>
          <div className="text-sm font-semibold text-[#e59c1e]">Interim</div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-gray-500">Sample Status Details:</span>
          {sampleStatuses.map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <span className="text-[10px] text-gray-500">{s.label}</span>
              <span className={`text-[10px] text-white px-1.5 py-0.5 rounded ${s.color}`}>{s.code}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <button className="flex items-center gap-1 text-xs border border-gray-200 rounded px-2 py-1 text-gray-600 hover:bg-gray-50">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          Patient Clinical Info
        </button>
        <button className="flex items-center gap-1 text-xs border border-gray-200 rounded px-2 py-1 text-gray-600 hover:bg-gray-50">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Histo history
        </button>
        <button className="flex items-center gap-1 text-xs border border-red-300 text-red-500 rounded px-2 py-1 hover:bg-red-50">
          Universal Precautions
        </button>
      </div>
    </div>
  );
}
