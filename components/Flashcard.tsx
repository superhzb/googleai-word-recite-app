
import React from 'react';
import type { Card } from '../types';
import Loader from './Loader';

interface FlashcardProps {
  card: Card;
  isFlipped: boolean;
  exampleSentence: string;
  isLoadingSentence: boolean;
}

const Flashcard: React.FC<FlashcardProps> = ({ card, isFlipped, exampleSentence, isLoadingSentence }) => {
  return (
    <div className="w-full h-80 md:h-96 perspective-1000">
      <div 
        className={`relative w-full h-full transform-style-preserve-3d transition-transform duration-700 ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* Front of the card */}
        <div className="absolute w-full h-full backface-hidden bg-slate-800 border-2 border-slate-700 rounded-2xl shadow-lg flex items-center justify-center p-6">
          <h2 className="text-4xl md:text-6xl font-bold text-center text-cyan-400 break-all">{card.word}</h2>
        </div>

        {/* Back of the card */}
        <div className="absolute w-full h-full backface-hidden bg-slate-800 border-2 border-slate-700 rounded-2xl shadow-lg flex flex-col justify-center p-6 md:p-8 transform rotate-y-180">
          <div className="flex flex-col gap-6 text-center">
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-slate-100 mb-2">{card.definition}</h3>
            </div>
            <hr className="border-slate-600" />
            <div className="h-20 flex items-center justify-center">
              {isLoadingSentence ? (
                <Loader />
              ) : (
                <p className="text-lg md:text-xl text-cyan-300 italic">
                  "{exampleSentence}"
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
