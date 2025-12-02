'use client';

import { useState, useMemo } from 'react';
import ChallengeCard from './ChallengeCard';
import { Search, Filter } from 'lucide-react';

interface Challenge {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  points: number;
  is_active: boolean;
}

interface ChallengeBoardProps {
  challenges: Challenge[];
  solvedIds: string[];
  userId: string;
}

export default function ChallengeBoard({ challenges, solvedIds, userId }: ChallengeBoardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const categories = useMemo(() => {
    const cats = new Set(challenges.map(c => c.category));
    return ['all', ...Array.from(cats)];
  }, [challenges]);

  const difficulties = ['all', 'easy', 'medium', 'hard', 'insane'];

  const filteredChallenges = useMemo(() => {
    return challenges.filter(challenge => {
      const matchesSearch = challenge.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        challenge.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || challenge.category === selectedCategory;
      const matchesDifficulty = selectedDifficulty === 'all' || challenge.difficulty === selectedDifficulty;
      
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [challenges, searchTerm, selectedCategory, selectedDifficulty]);

  const groupedChallenges = useMemo(() => {
    const grouped: Record<string, Challenge[]> = {};
    filteredChallenges.forEach(challenge => {
      if (!grouped[challenge.category]) {
        grouped[challenge.category] = [];
      }
      grouped[challenge.category].push(challenge);
    });
    return grouped;
  }, [filteredChallenges]);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search challenges..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white appearance-none"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white appearance-none"
          >
            {difficulties.map(diff => (
              <option key={diff} value={diff}>
                {diff === 'all' ? 'All Difficulties' : diff.charAt(0).toUpperCase() + diff.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 text-sm text-gray-400">
          Showing {filteredChallenges.length} of {challenges.length} challenges
          {solvedIds.length > 0 && ` • ${solvedIds.length} solved`}
        </div>
      </div>

      {/* Challenge Groups */}
      {Object.keys(groupedChallenges).length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-xl">No challenges found</p>
          <p className="mt-2">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedChallenges).map(([category, categoryChallenges]) => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <span className="bg-blue-600 px-3 py-1 rounded-lg mr-3">
                  {category}
                </span>
                <span className="text-gray-500 text-lg">
                  ({categoryChallenges.length})
                </span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categoryChallenges.map(challenge => (
                  <ChallengeCard
                    key={challenge.id}
                    challenge={challenge}
                    isSolved={solvedIds.includes(challenge.id)}
                    userId={userId}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
