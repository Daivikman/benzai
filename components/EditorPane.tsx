import React from 'react';

interface EditorPaneProps {
  content: string;
  setContent: (content: string) => void;
  language: string;
}

export const EditorPane: React.FC<EditorPaneProps> = ({ content, setContent, language }) => {
  return (
    <div className="flex-1 flex flex-col bg-[#060822] rounded-lg border border-blue-900/50 min-h-0">
      <div className="flex-shrink-0 bg-slate-900/50 px-4 py-2 border-b border-blue-900/50">
        <span className="text-sm font-medium text-gray-400">editor.js / {language.toLowerCase()}</span>
      </div>
      <div className="flex-1 p-1 relative">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full h-full bg-transparent text-gray-300 font-mono resize-none focus:outline-none p-4"
          placeholder="Enter your code here to explain, debug, or optimize..."
          spellCheck="false"
        />
      </div>
      <div className="flex-shrink-0 bg-slate-900/50 px-4 py-1 border-t border-blue-900/50 text-xs text-gray-500">
        <span>Ln 1, Col 1</span>
        <span className="mx-4">|</span>
        <span>UTF-8</span>
         <span className="mx-4">|</span>
        <span>{language}</span>
      </div>
    </div>
  );
};
