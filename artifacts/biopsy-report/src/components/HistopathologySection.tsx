import { useState } from "react";
import SampleInformation from "./sections/SampleInformation";
import GrossAppearance from "./sections/GrossAppearance";
import MicroscopySection from "./sections/MicroscopySection";
import ForIndexingSection from "./sections/ForIndexingSection";
import CommentsSection from "./sections/CommentsSection";
import UploadImageSection from "./sections/UploadImageSection";
import SecondOpinionSection from "./sections/SecondOpinionSection";
import SlidesBlockRetention from "./sections/SlidesBlockRetention";
import MemberWorkLog from "./sections/MemberWorkLog";

export default function HistopathologySection() {
  const [activeSubTab, setActiveSubTab] = useState("biopsy-medium");

  return (
    <div>
      <div className="bg-white rounded border border-gray-200 p-3 mb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-gray-800 uppercase tracking-wide">HISTOPATHOLOGY</span>
            <span className="bg-gray-700 text-white text-xs px-2 py-0.5 rounded">O2 - Test</span>
          </div>
          <span className="text-sm font-semibold text-gray-700">Histo ID: TH250400001</span>
        </div>
        <div className="flex items-center gap-0 mt-2 border-b border-gray-200">
          {["Biopsy - Medium", "IHC - Any 4 markers"].map((tab) => {
            const id = tab.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
            return (
              <button
                key={tab}
                onClick={() => setActiveSubTab(id)}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                  activeSubTab === id
                    ? "border-gray-800 text-gray-800"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      <SampleInformation />
      <GrossAppearance />
      <MicroscopySection />
      <ForIndexingSection />
      <CommentsSection />
      <UploadImageSection />
      <SecondOpinionSection />
      <SlidesBlockRetention />
      <MemberWorkLog />
    </div>
  );
}
