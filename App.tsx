
import React, { useState, useEffect, useCallback } from 'react';
import type { Card } from './types';
import WordInput from './components/WordInput';
import Flashcard from './components/Flashcard';
import { generateExampleSentence } from './services/geminiService';
import { ArrowLeftIcon, ArrowRightIcon, FlipIcon, ShuffleIcon, ResetIcon } from './components/icons';

const App: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [exampleSentence, setExampleSentence] = useState('');
  const [isLoadingSentence, setIsLoadingSentence] = useState(false);
  const [view, setView] = useState<'input' | 'flashcards'>('input');
  
  const currentCard = cards[currentCardIndex];

  const fetchSentence = useCallback(async () => {
    if (cards.length > 0) {
      setIsLoadingSentence(true);
      setExampleSentence('');
      const sentence = await generateExampleSentence(cards[currentCardIndex].word);
      setExampleSentence(sentence);
      setIsLoadingSentence(false);
    }
  }, [cards, currentCardIndex]);

  useEffect(() => {
    setIsFlipped(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCardIndex]);
  
  useEffect(() => {
    if (isFlipped) {
        fetchSentence();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFlipped]);

  const handleStartStudying = (text: string) => {
    const parsedCards: Card[] = text
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.includes(':'))
      .map(line => {
        const parts = line.split(':');
        const word = parts[0].trim();
        const definition = parts.slice(1).join(':').trim();
        return { word, definition };
      });

    if (parsedCards.length > 0) {
      setCards(parsedCards);
      setCurrentCardIndex(0);
      setView('flashcards');
    }
  };

  const goToNext = () => {
    setCurrentCardIndex(prevIndex => (prevIndex + 1) % cards.length);
  };

  const goToPrev = () => {
    setCurrentCardIndex(prevIndex => (prevIndex - 1 + cards.length) % cards.length);
  };
  
  const goToRandom = () => {
      let randomIndex;
      do {
          randomIndex = Math.floor(Math.random() * cards.length);
      } while (cards.length > 1 && randomIndex === currentCardIndex);
      setCurrentCardIndex(randomIndex);
  };

  const handleReset = () => {
    setCards([]);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setExampleSentence('');
    setView('input');
  };

  if (view === 'input') {
    return (
      <main className="min-h-screen w-full flex items-center justify-center p-4">
        <WordInput onStart={handleStartStudying} />
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-4 text-slate-100 gap-8">
      <div className="w-full max-w-2xl flex flex-col gap-4">
        <div className="flex justify-between items-center text-slate-400">
            <button onClick={handleReset} className="flex items-center gap-2 px-3 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                <ResetIcon className="w-5 h-5"/>
                New List
            </button>
            <p className="font-mono text-lg">
                {currentCardIndex + 1} / {cards.length}
            </p>
        </div>
        
        {currentCard && (
          <Flashcard 
            card={currentCard} 
            isFlipped={isFlipped}
            exampleSentence={exampleSentence}
            isLoadingSentence={isLoadingSentence}
          />
        )}
      </div>

      <div className="flex items-center justify-center gap-4 flex-wrap">
        <button onClick={goToPrev} className="p-4 bg-slate-800 rounded-full hover:bg-cyan-600 transition-colors duration-300 transform hover:scale-110">
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <button onClick={() => setIsFlipped(!isFlipped)} className="px-8 py-4 bg-cyan-600 rounded-full text-lg font-bold hover:bg-cyan-500 transition-colors duration-300 transform hover:scale-110 flex items-center gap-2">
            <FlipIcon className="w-6 h-6"/>
            Flip
        </button>
         <button onClick={goToRandom} className="p-4 bg-slate-800 rounded-full hover:bg-cyan-600 transition-colors duration-300 transform hover:scale-110">
          <ShuffleIcon className="w-6 h-6" />
        </button>
        <button onClick={goToNext} className="p-4 bg-slate-800 rounded-full hover:bg-cyan-600 transition-colors duration-300 transform hover:scale-110">
          <ArrowRightIcon className="w-6 h-6" />
        </button>
      </div>
       <footer className="text-slate-600 text-sm mt-8">
        Powered by Gemini API
      </footer>
    </main>
  );
};

export default App;

// Add custom utilities for 3D transform effects in Tailwind
const style = document.createElement('style');
style.innerHTML = `
  .perspective-1000 { perspective: 1000px; }
  .transform-style-preserve-3d { transform-style: preserve-3d; }
  .rotate-y-180 { transform: rotateY(180deg); }
  .backface-hidden { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
`;
document.head.appendChild(style);
