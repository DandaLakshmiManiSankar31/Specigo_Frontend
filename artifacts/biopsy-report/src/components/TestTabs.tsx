interface TestTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: "routine", label: "Routine" },
  { id: "culture", label: "Culture & Sensitivity" },
  { id: "cytology", label: "Cytology" },
  { id: "histopathology", label: "Histopathology" },
];

export default function TestTabs({ activeTab, onTabChange }: TestTabsProps) {
  return (
    <div className="flex items-center gap-0 border-b border-gray-200">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === tab.id
              ? "border-[#00bcd4] text-[#00bcd4]"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
