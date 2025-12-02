'use client';

import { useState } from 'react';
import { Check, Info } from 'lucide-react';
import ChallengeDetailModal from './ChallengeDetailModal';

interface ChallengeCardProps {
  challenge: any;
  isSolved: boolean;
  userId: string;
}

export default function ChallengeCard({ challenge, isSolved, userId }: ChallengeCardProps) {
  const [showDetailModal, setShowDetailModal] = useState(false);

  const difficultyStyles: Record<string, string> = {
    easy: 'difficulty-easy',
    medium: 'difficulty-medium',
    hard: 'difficulty-hard',
    insane: 'difficulty-insane',
  };

  return (
    <>
      <div 
        onClick={() => setShowDetailModal(true)}
        className={`bg-gray-800 border ${isSolved ? 'border-green-500' : 'border-gray-700'} rounded-lg p-6 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition cursor-pointer animate-slide-in relative group`}
      >
        {/* Solved Badge */}
        {isSolved && (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center">
            <Check className="h-3 w-3 mr-1" />
            SOLVED
          </div>
        )}

        {/* Click to view indicator */}
        <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold flex items-center opacity-0 group-hover:opacity-100 transition">
          <Info className="h-3 w-3 mr-1" />
          Click to view
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-2 pr-20 group-hover:text-blue-400 transition">
          {challenge.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-4 line-clamp-3">
          {challenge.description}
        </p>

        {/* Meta Info */}
        <div className="flex items-center justify-between mb-4">
          <span className={`px-3 py-1 rounded text-xs font-semibold ${difficultyStyles[challenge.difficulty.toLowerCase()] || 'bg-gray-700 text-gray-300'}`}>
            {challenge.difficulty.toUpperCase()}
          </span>
          <span className="text-yellow-500 font-bold text-lg">
            {challenge.points} pts
          </span>
        </div>

        {/* Category Badge */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 uppercase tracking-wide">
            {challenge.category}
          </span>
        </div>
      </div>

      {showDetailModal && (
        <ChallengeDetailModal
          challenge={challenge}
          isSolved={isSolved}
          userId={userId}
          onClose={() => setShowDetailModal(false)}
        />
      )}
    </>
  );
}
