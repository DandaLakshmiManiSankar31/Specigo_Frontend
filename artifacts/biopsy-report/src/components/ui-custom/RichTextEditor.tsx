import { Bold, Italic, Underline, Strikethrough, List, ListOrdered, AlignLeft, AlignCenter, AlignRight, AlignJustify, Link, Undo, Redo, ChevronDown, Type, Mic } from "lucide-react";

interface RichTextEditorProps {
  placeholder?: string;
}

export default function RichTextEditor({ placeholder = "Enter" }: RichTextEditorProps) {
  return (
    <div className="border border-gray-200 rounded overflow-hidden">
      <div className="flex items-center gap-0.5 px-2 py-1.5 border-b border-gray-200 bg-gray-50 flex-wrap">
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Undo"><Undo className="w-3.5 h-3.5" /></button>
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Redo"><Redo className="w-3.5 h-3.5" /></button>
        <div className="w-px h-4 bg-gray-300 mx-1" />
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600 font-bold text-xs" title="Bold"><Bold className="w-3.5 h-3.5" /></button>
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Italic"><Italic className="w-3.5 h-3.5" /></button>
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Underline"><Underline className="w-3.5 h-3.5" /></button>
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Strikethrough"><Strikethrough className="w-3.5 h-3.5" /></button>
        <div className="w-px h-4 bg-gray-300 mx-1" />
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Bullet List"><List className="w-3.5 h-3.5" /></button>
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Ordered List"><ListOrdered className="w-3.5 h-3.5" /></button>
        <div className="w-px h-4 bg-gray-300 mx-1" />
        <button className="p-1 rounded hover:bg-gray-200 bg-gray-200 text-gray-700" title="Align Left"><AlignLeft className="w-3.5 h-3.5" /></button>
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Align Center"><AlignCenter className="w-3.5 h-3.5" /></button>
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Align Right"><AlignRight className="w-3.5 h-3.5" /></button>
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Justify"><AlignJustify className="w-3.5 h-3.5" /></button>
        <div className="w-px h-4 bg-gray-300 mx-1" />
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Link"><Link className="w-3.5 h-3.5" /></button>
      </div>
      <div className="flex items-center gap-1 px-2 py-1 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-1 border border-gray-200 rounded px-1.5 py-0.5 bg-white text-xs text-gray-600">
          Normal <ChevronDown className="w-3 h-3 ml-1" />
        </div>
        <div className="flex items-center gap-1 border border-gray-200 rounded px-1.5 py-0.5 bg-white text-xs text-gray-600">
          12pt <ChevronDown className="w-3 h-3 ml-1" />
        </div>
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Font"><Type className="w-3.5 h-3.5" /></button>
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Color">
          <div className="w-3.5 h-3.5 border border-gray-300 bg-gradient-to-br from-red-500 via-yellow-400 to-blue-500 rounded-sm" />
        </button>
        <div className="w-px h-4 bg-gray-300 mx-1" />
        <button className="p-1 rounded hover:bg-gray-200 text-gray-600" title="Voice"><Mic className="w-3.5 h-3.5" /></button>
      </div>
      <div
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        className="min-h-[120px] px-3 py-2 text-sm text-gray-700 focus:outline-none [&:empty]:before:content-[attr(data-placeholder)] [&:empty]:before:text-gray-400"
      />
    </div>
  );
}
