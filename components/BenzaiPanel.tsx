import React, { useState, useEffect, useRef } from 'react';
import { AIMode } from '../types';
import { SUPPORTED_LANGUAGES } from '../constants';
import { CodeIcon, ExplainIcon, DebugIcon, OptimizeIcon, MicIcon, SendIcon, LoadingIcon, WarningIcon, CopyIcon, CheckIcon } from './Icons';
import ReactMarkdown from 'https://esm.sh/react-markdown@9';
import remarkGfm from 'https://esm.sh/remark-gfm@4';


interface BenzaiPanelProps {
  activeMode: AIMode;
  setActiveMode: (mode: AIMode) => void;
  selectedLanguage: string;
  setSelectedLanguage: (lang: string) => void;
  aiOutput: string;
  isLoading: boolean;
  error: string | null;
  onSubmit: (prompt: string) => void;
}

const modeConfig = {
  [AIMode.Code]: { icon: CodeIcon, title: 'Code Generation', description: 'Describe what you want to build.' },
  [AIMode.Explain]: { icon: ExplainIcon, title: 'Code Explanation', description: 'Paste code in the editor to explain.' },
  [AIMode.Debug]: { icon: DebugIcon, title: 'Code Debugging', description: 'Paste code in the editor to debug.' },
  [AIMode.Optimize]: { icon: OptimizeIcon, title: 'Code Optimization', description: 'Paste code in the editor to optimize.' },
};

// Web Speech API compatibility
// Fix: Cast window to `any` to access non-standard browser APIs for SpeechRecognition.
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;
if (recognition) {
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
}

const CustomPre: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [copied, setCopied] = useState(false);

  if (!React.isValidElement(children) || children.type !== 'code') {
    return <pre>{children}</pre>;
  }
  
  // Fix: Cast `children.props` to access the `children` property, as its type is not correctly inferred.
  const codeString = String((children.props as { children: React.ReactNode }).children).replace(/\n$/, '');

  const handleCopy = () => {
    if (!codeString) return;
    navigator.clipboard.writeText(codeString).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy code: ', err);
    });
  };

  return (
    <div className="relative group">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1.5 rounded-md bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200"
        aria-label="Copy code to clipboard"
        title="Copy code"
      >
        {copied ? <CheckIcon className="w-4 h-4 text-lime-400" /> : <CopyIcon className="w-4 h-4" />}
      </button>
      <pre>{children}</pre>
    </div>
  );
};


export const BenzaiPanel: React.FC<BenzaiPanelProps> = ({
  activeMode,
  setActiveMode,
  selectedLanguage,
  setSelectedLanguage,
  aiOutput,
  isLoading,
  error,
  onSubmit,
}) => {
  const [prompt, setPrompt] = useState('');
  const [isListening, setIsListening] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [aiOutput, isLoading]);
  
  useEffect(() => {
    if (!recognition) return;

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setPrompt(transcript);
      setIsListening(false);
      onSubmit(transcript);
    };
    recognition.onerror = (event: any) => {
      console.error('Speech recognition error', event.error);
      setIsListening(false);
    };
    recognition.onend = () => {
        setIsListening(false);
    };

  }, [onSubmit]);


  const handleListen = () => {
    if (!recognition) {
        alert("Voice recognition is not supported in your browser.");
        return;
    }
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };


  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSubmit(prompt);
      if (activeMode === AIMode.Code) {
        setPrompt('');
      }
    }
  };

  const currentModeInfo = modeConfig[activeMode];
  const ButtonIcon = currentModeInfo.icon;

  return (
    <div className="w-full md:w-1/2 flex flex-col holographic-panel rounded-lg overflow-hidden min-h-0">
      {/* Header */}
      <div className="p-4 border-b border-blue-900/50">
        <h2 className="font-orbitron text-lg font-bold text-lime-300 text-center">{currentModeInfo.title}</h2>
      </div>

      {/* Mode Selector */}
      <div className="flex justify-around p-3 bg-black/20">
        {Object.values(AIMode).map((mode) => {
          const Icon = modeConfig[mode].icon;
          const isActive = activeMode === mode;
          return (
            <button
              key={mode}
              onClick={() => setActiveMode(mode)}
              className={`p-3 rounded-full transition-all duration-300 ${isActive ? 'bg-lime-400/20 neon-glow' : 'hover:bg-gray-700'}`}
              title={modeConfig[mode].title}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'text-lime-300' : 'text-gray-400'}`} />
            </button>
          );
        })}
      </div>

      {/* Output */}
      <div ref={outputRef} className="flex-1 p-4 overflow-y-auto prose prose-invert prose-sm max-w-none prose-pre:bg-[#060822] prose-pre:border prose-pre:border-blue-900/50 prose-pre:p-4 prose-pre:rounded-lg">
        {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full text-lime-300">
                <LoadingIcon className="w-12 h-12 animate-spin" />
                <p className="mt-4 font-orbitron">BENZAI is thinking...</p>
            </div>
        ) : error ? (
            <div className="flex flex-col items-center justify-center h-full text-red-400">
                <WarningIcon className="w-12 h-12" />
                <p className="mt-4 font-bold">Error</p>
                <p className="text-center">{error}</p>
            </div>
        ) : aiOutput ? (
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                pre: CustomPre,
              }}
            >
              {aiOutput}
            </ReactMarkdown>
        ) : (
             <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <p className="font-orbitron text-lg">BENZAI Assistant</p>
                <p className="text-center mt-2">{currentModeInfo.description}</p>
            </div>
        )}
      </div>

      {/* Input Form */}
      <div className="p-4 border-t border-blue-900/50 bg-black/20">
        <div className="mb-2">
            <label htmlFor="language-select" className="text-xs text-gray-400">Language:</label>
            <select
                id="language-select"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-md p-1.5 mt-1 text-sm focus:ring-lime-400 focus:border-lime-400"
            >
                {SUPPORTED_LANGUAGES.map(lang => <option key={lang} value={lang}>{lang}</option>)}
            </select>
        </div>
        {activeMode === AIMode.Code ? (
            <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
            <div className="relative flex-1">
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., 'create a react login form'"
                    className="w-full bg-gray-900 border border-gray-700 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-lime-500"
                    disabled={isLoading}
                />
                 <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    {isListening && <div className="w-5 h-5 bg-red-500 rounded-full animate-pulse"></div>}
                </div>
            </div>
            <button type="button" onClick={handleListen} disabled={isLoading} className={`p-2 rounded-full transition-colors ${isListening ? 'bg-red-500 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                <MicIcon className="w-5 h-5" />
            </button>
            <button type="submit" disabled={isLoading} className="p-2 rounded-full bg-lime-500 hover:bg-lime-400 text-black transition-colors disabled:opacity-50">
                <SendIcon className="w-5 h-5" />
            </button>
            </form>
        ) : (
          <div className="mt-2">
            <button
              onClick={() => onSubmit('analyze')}
              disabled={isLoading}
              className="w-full bg-lime-500 hover:bg-lime-400 text-black font-bold py-3 px-4 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-orbitron"
            >
              {isLoading ? (
                <>
                  <LoadingIcon className="w-6 h-6 animate-spin" />
                  <span>ANALYZING...</span>
                </>
              ) : (
                <>
                  <ButtonIcon className="w-6 h-6" />
                  <span>{activeMode} CODE</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};