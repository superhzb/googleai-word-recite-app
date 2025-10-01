
import React, { useState } from 'react';

interface WordInputProps {
  onStart: (text: string) => void;
}

const WordInput: React.FC<WordInputProps> = ({ onStart }) => {
  const [text, setText] = useState('');

  const placeholderText = `Enter words and definitions here.
Each on a new line.
Format: word : definition

Example:
serendipity : the occurrence and development of events by chance in a happy or beneficial way
ephemeral : lasting for a very short time
ubiquitous : present, appearing, or found everywhere
`;

  const handleStart = () => {
    if (text.trim()) {
      onStart(text);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-8 bg-slate-800 rounded-2xl shadow-2xl flex flex-col gap-6 text-slate-100">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-cyan-400">Gemini Flashcards</h1>
      <p className="text-center text-slate-400">
        Paste your vocabulary list below. Gemini will provide example sentences to boost your learning.
      </p>
      <textarea
        className="w-full h-64 p-4 bg-slate-900 border-2 border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-300 resize-none placeholder-slate-500"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholderText}
      />
      <button
        onClick={handleStart}
        disabled={!text.trim()}
        className="w-full py-3 px-6 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
      >
        Start Studying
      </button>
    </div>
  );
};

export default WordInput;
