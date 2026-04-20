import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import PatientDetails from "@/components/PatientDetails";
import TestTabs from "@/components/TestTabs";
import HistopathologySection from "@/components/HistopathologySection";

export default function BiopsyReportEntry() {
  const [activeTab, setActiveTab] = useState("histopathology");

  return (
    <div className="flex h-screen bg-[#f5f6f8] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <div className="flex-1 overflow-y-auto p-4">
          <PatientDetails />
          <div className="mt-4">
            <div className="mb-3">
              <h2 className="text-base font-semibold text-gray-700">Fill Observed Value of individual test</h2>
            </div>
            <div className="flex items-center justify-between mb-4">
              <TestTabs activeTab={activeTab} onTabChange={setActiveTab} />
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Sub-Department</span>
                  <div className="flex items-center gap-1 border border-gray-200 rounded px-2 py-1 text-xs bg-white">
                    <span className="text-gray-400">Search Here</span>
                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" /></svg>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Status</span>
                  <div className="flex items-center gap-1 border border-gray-200 rounded px-2 py-1 text-xs bg-white">
                    <span className="text-gray-400">Search Here</span>
                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" /></svg>
                  </div>
                </div>
              </div>
            </div>
            {activeTab === "histopathology" && <HistopathologySection />}
          </div>
        </div>
      </div>
    </div>
  );
}
