import { Info, Calendar, Clock } from "lucide-react";

const sampleStatuses = [
  { label: "Biopy - S", color: "bg-[#6d4fc7]", code: "678899VBJ6" },
  { label: "Urine", color: "bg-yellow-400", code: "678899VBJ6" },
  { label: "Serum", color: "bg-orange-400", code: "678899VBJ6" },
];

function Divider() {
  return <div className="w-px self-stretch bg-gray-200 mx-1.5 flex-shrink-0" style={{ minHeight: 32 }} />;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex-shrink-0">
      <div className="text-[10px] text-gray-400 leading-tight mb-0.5 whitespace-nowrap">{label}</div>
      <div className="text-[12px] font-semibold text-gray-800 leading-tight">{children}</div>
    </div>
  );
}

export default function PatientDetails() {
  return (
    <div className="bg-white rounded border border-gray-200 p-2.5">
      <div className="text-[11px] font-medium text-gray-500 mb-1.5">Patient Details</div>

      <div className="flex items-center overflow-x-auto min-w-0 pb-0.5">
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
            <svg className="w-4.5 h-4.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
          <Field label="Patient Name">Mukesh Kumar Sharma</Field>
        </div>

        <Divider />
        <Field label="Age | Gender">35 | Male</Field>

        <Divider />
        <Field label="Patient ID">78549876530248</Field>

        <Divider />
        <Field label="Date of Birth">12 March 1985</Field>

        <Divider />
        <Field label="Referred Doctor">
          <span className="flex items-center gap-0.5">
            Dr. Krishna Gupta
            <Info className="w-2.5 h-2.5 text-gray-400 flex-shrink-0" />
          </span>
        </Field>

        <Divider />
        <Field label="Date & Time of Received sample">
          <span className="flex items-center gap-1.5">
            <span className="flex items-center gap-0.5">
              <Calendar className="w-2.5 h-2.5 text-gray-500 flex-shrink-0" />
              07/04/2025
            </span>
            <span className="flex items-center gap-0.5">
              <Clock className="w-2.5 h-2.5 text-gray-500 flex-shrink-0" />
              07:00 AM
            </span>
          </span>
        </Field>

        <Divider />
        <Field label="Report Status">
          <span className="text-[#e59c1e]">Interim</span>
        </Field>

        <Divider />

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-[10px] text-gray-500 whitespace-nowrap">Sample Status Details:</span>
          {sampleStatuses.map((s) => (
            <div key={s.label} className="flex flex-col items-start flex-shrink-0">
              <span className="text-[10px] text-gray-500 mb-0.5 whitespace-nowrap">{s.label}</span>
              <div className="flex items-center gap-1">
                <span className={`inline-block w-2 h-2 rounded-[2px] flex-shrink-0 ${s.color}`} />
                <span className="text-[10px] text-gray-600 whitespace-nowrap">{s.code}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <button className="flex items-center gap-1.5 text-xs border border-gray-200 rounded px-2.5 py-1 text-gray-600 hover:bg-gray-50 whitespace-nowrap">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Patient Clinical Info
        </button>
        <button className="flex items-center gap-1.5 text-xs border border-gray-200 rounded px-2.5 py-1 text-gray-600 hover:bg-gray-50 whitespace-nowrap">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Histo history
        </button>
        <button className="text-xs border border-red-300 text-red-500 rounded px-2.5 py-1 hover:bg-red-50 whitespace-nowrap">
          Universal Precautions
        </button>
      </div>
    </div>
  );
}
