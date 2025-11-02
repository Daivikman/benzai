import React, { useState, useCallback } from 'react';
import { EditorPane } from './components/EditorPane';
import { BenzaiPanel } from './components/BenzaiPanel';
import { AIMode } from './types';
import { runAI } from './services/geminiService';
import { PROMPT_TEMPLATES } from './constants';

const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<AIMode>(AIMode.Code);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('JavaScript');
  const [editorContent, setEditorContent] = useState<string>('');
  const [aiOutput, setAiOutput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (promptText: string) => {
    setIsLoading(true);
    setError(null);
    setAiOutput('');

    const content = activeMode === AIMode.Code ? promptText : editorContent;
    if (!content && (activeMode !== AIMode.Code)) {
      setError("Please provide some code in the editor to proceed.");
      setIsLoading(false);
      return;
    }

    try {
      const prompt = PROMPT_TEMPLATES[activeMode](selectedLanguage, content);
      const result = await runAI(prompt);
      setAiOutput(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [activeMode, selectedLanguage, editorContent]);

  return (
    <div className="flex h-screen w-full bg-[#0A0C2B] text-gray-300 overflow-hidden">
      <main className="flex-1 flex flex-col md:flex-row p-2 md:p-4 gap-4 overflow-hidden">
        <EditorPane content={editorContent} setContent={setEditorContent} language={selectedLanguage} />
        <BenzaiPanel
          activeMode={activeMode}
          setActiveMode={setActiveMode}
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
          aiOutput={aiOutput}
          isLoading={isLoading}
          error={error}
          onSubmit={handleSubmit}
        />
      </main>
    </div>
  );
};

export default App;