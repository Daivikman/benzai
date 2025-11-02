import React from 'react';
import { FileCodeIcon, FolderIcon, ReactIcon, DatabaseIcon, TerminalIcon } from './Icons';

export const Sidebar: React.FC = () => {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-[#060822] p-4 border-r border-blue-900/50">
      <div className="flex items-center gap-2 mb-6">
        <h1 className="font-orbitron text-2xl font-bold text-lime-300 neon-text">BENZAI</h1>
      </div>
      <div className="flex-1 space-y-4">
        <p className="text-xs uppercase text-gray-500 font-semibold tracking-wider">Explorer</p>
        <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer hover:text-lime-300 transition-colors">
                <FolderIcon className="w-5 h-5 text-sky-400" />
                <span>src</span>
            </div>
            <div className="ml-4 space-y-2">
                 <div className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer hover:text-lime-300 transition-colors">
                    <FolderIcon className="w-5 h-5 text-sky-400" />
                    <span>components</span>
                </div>
                 <div className="flex items-center gap-2 text-sm text-white cursor-pointer hover:text-lime-300 transition-colors ml-4">
                    <ReactIcon className="w-5 h-5 text-cyan-400" />
                    <span>BenzaiPanel.tsx</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer hover:text-lime-300 transition-colors">
                    <ReactIcon className="w-5 h-5 text-cyan-400" />
                    <span>App.tsx</span>
                </div>
                 <div className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer hover:text-lime-300 transition-colors">
                    <FileCodeIcon className="w-5 h-5 text-yellow-400" />
                    <span>index.html</span>
                </div>
            </div>
             <div className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer hover:text-lime-300 transition-colors">
                <FolderIcon className="w-5 h-5 text-sky-400" />
                <span>services</span>
            </div>
             <div className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer hover:text-lime-300 transition-colors">
                <DatabaseIcon className="w-5 h-5 text-purple-400" />
                <span>database.sql</span>
            </div>
             <div className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer hover:text-lime-300 transition-colors">
                <TerminalIcon className="w-5 h-5 text-green-400" />
                <span>package.json</span>
            </div>
        </div>
      </div>
       <div className="text-xs text-gray-600">
        <p>&copy; 2024 BENZAI Systems</p>
      </div>
    </aside>
  );
};
