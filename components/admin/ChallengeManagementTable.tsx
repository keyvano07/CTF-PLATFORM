'use client';

import { useState } from 'react';
import { Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Challenge {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  points: number;
  is_active: boolean;
  created_at: string;
}

interface ChallengeManagementTableProps {
  challenges: Challenge[];
}

export default function ChallengeManagementTable({ challenges }: ChallengeManagementTableProps) {
  const [loading, setLoading] = useState<string | null>(null);
  const supabase = createClient();
  const router = useRouter();

  const toggleActive = async (id: string, currentStatus: boolean) => {
    setLoading(id);
    try {
      const { error } = await supabase
        .from('challenges')
        // @ts-ignore
        .update({ is_active: !currentStatus })
        .eq('id', id);

      if (error) throw error;

      toast.success(`Challenge ${!currentStatus ? 'activated' : 'deactivated'}`);
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update challenge');
    } finally {
      setLoading(null);
    }
  };

  const deleteChallenge = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

    setLoading(id);
    try {
      const { error } = await supabase
        .from('challenges')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast.success('Challenge deleted');
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete challenge');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-900 border-b border-gray-700">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Title</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Category</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Difficulty</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">Points</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">Status</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {challenges.map((challenge) => (
              <tr
                key={challenge.id}
                className="border-b border-gray-700 hover:bg-gray-700/50 transition"
              >
                <td className="px-6 py-4">
                  <div>
                    <p className="font-semibold text-white">{challenge.title}</p>
                    <p className="text-xs text-gray-500">{challenge.id}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded text-xs">
                    {challenge.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-semibold difficulty-${challenge.difficulty.toLowerCase()}`}>
                    {challenge.difficulty}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="font-bold text-yellow-500">{challenge.points}</span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => toggleActive(challenge.id, challenge.is_active)}
                    disabled={loading === challenge.id}
                    className={`inline-flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-semibold transition ${
                      challenge.is_active
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30'
                        : 'bg-gray-700 text-gray-400 border border-gray-600 hover:bg-gray-600'
                    }`}
                  >
                    {challenge.is_active ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                    <span>{challenge.is_active ? 'Active' : 'Inactive'}</span>
                  </button>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end space-x-2">
                    <Link
                      href={`/admin/challenges/${challenge.id}/edit`}
                      className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </Link>
                    <button
                      onClick={() => deleteChallenge(challenge.id, challenge.title)}
                      disabled={loading === challenge.id}
                      className="p-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white rounded transition"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {challenges.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <p className="text-xl">No challenges yet</p>
          <p className="mt-2">Create your first challenge to get started</p>
        </div>
      )}
    </div>
  );
}
