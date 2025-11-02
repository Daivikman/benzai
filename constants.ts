import { AIMode } from './types';

export const SUPPORTED_LANGUAGES: string[] = [
  'HTML',
  'CSS',
  'JavaScript',
  'React JS',
  'PHP',
  'Node.js',
  'Python',
  'Java',
  'C',
  'C++',
  'R',
  'Kafka',
  'SQL',
  'Go',
  'Swift',
  'Rust',
  'C#',
  'TypeScript',
];

export const PROMPT_TEMPLATES: Record<AIMode, (lang: string, content: string) => string> = {
  [AIMode.Code]: (lang, content) => 
    `You are BENZAI, an expert AI coding assistant. Generate a clean, idiomatic, and functional code snippet in ${lang} for the following request: "${content}". Provide only the code block in a markdown format.`,
  [AIMode.Explain]: (lang, content) =>
    `You are BENZAI, an expert AI coding assistant. Provide a clear, concise, and step-by-step natural language explanation for the following block of ${lang} code. Use markdown for formatting, including headers, lists, and code blocks for clarity.\n\n\`\`\`${lang}\n${content}\n\`\`\``,
  [AIMode.Debug]: (lang, content) =>
    `You are BENZAI, an expert AI bug finder. Analyze the following ${lang} code, identify potential bugs, suggest the exact line(s) for the error, and provide a clear, actionable fix in markdown format. If no bugs are found, state that the code appears to be correct. Structure your response with "Bug Analysis" and "Suggested Fix" sections.\n\n\`\`\`${lang}\n${content}\n\`\`\``,
  [AIMode.Optimize]: (lang, content) =>
    `You are BENZAI, an expert AI code optimizer. Analyze the following ${lang} code for performance, readability, and best practices. Then, suggest and generate a more optimized version. Explain the improvements you made. Use markdown format, presenting the original and optimized code in clearly marked code blocks for comparison.\n\n\`\`\`${lang}\n${content}\n\`\`\``,
};
