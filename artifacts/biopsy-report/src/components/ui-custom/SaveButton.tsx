interface SaveButtonProps {
  label?: string;
  onClick?: () => void;
}

export default function SaveButton({ label = "Save", onClick }: SaveButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-[#00bcd4] hover:bg-[#00acc1] text-white text-sm font-medium px-5 py-1.5 rounded transition-colors"
    >
      {label}
    </button>
  );
}
