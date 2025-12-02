'use client';

import { Trophy, Medal, Award } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface LeaderboardEntry {
  id: string;
  username: string;
  email: string;
  total_points: number;
  solved_challenges: number;
  last_solve_at: string | null;
}

interface LeaderboardTableProps {
  data: LeaderboardEntry[];
}

export default function LeaderboardTable({ data }: LeaderboardTableProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-orange-600" />;
      default:
        return null;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-yellow-500/10 border-yellow-500/30';
      case 2:
        return 'bg-gray-500/10 border-gray-500/30';
      case 3:
        return 'bg-orange-500/10 border-orange-500/30';
      default:
        return 'bg-gray-800 border-gray-700';
    }
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-900 border-b border-gray-700">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Rank</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Player</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">Points</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">Solved</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Last Solve</th>
            </tr>
          </thead>
          <tbody>
            {data.map((entry, index) => {
              const rank = index + 1;
              
              return (
                <tr
                  key={entry.id}
                  className={`border-b border-gray-700 ${getRankColor(rank)} hover:bg-gray-700/50 transition`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getRankIcon(rank)}
                      <span className={`font-bold ${rank <= 3 ? 'text-white text-lg' : 'text-gray-400'}`}>
                        #{rank}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-white">{entry.username}</p>
                      <p className="text-xs text-gray-500">{entry.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-lg font-bold">
                      {entry.total_points || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-lg font-semibold">
                      {entry.solved_challenges || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {entry.last_solve_at
                      ? formatDistanceToNow(new Date(entry.last_solve_at), { addSuffix: true })
                      : 'Never'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {data.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <p className="text-xl">No entries yet</p>
          <p className="mt-2">Be the first to solve challenges!</p>
        </div>
      )}
    </div>
  );
}
