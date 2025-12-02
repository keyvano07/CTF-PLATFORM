'use client';

import { useState, useMemo } from 'react';
import { Check, X, Download } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';

interface Submission {
  id: string;
  submitted_flag: string;
  is_correct: boolean;
  attempt_number: number;
  points_awarded: number | null;
  submitted_at: string;
  users: { username: string; email: string } | null;
  challenges: { title: string; category: string; points: number } | null;
}

interface SubmissionsLogProps {
  submissions: Submission[];
}

export default function SubmissionsLog({ submissions }: SubmissionsLogProps) {
  const [filter, setFilter] = useState<'all' | 'correct' | 'incorrect'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((sub) => {
      const matchesFilter =
        filter === 'all' ||
        (filter === 'correct' && sub.is_correct) ||
        (filter === 'incorrect' && !sub.is_correct);

      const matchesSearch =
        searchTerm === '' ||
        sub.users?.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.challenges?.title.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [submissions, filter, searchTerm]);

  const exportToCSV = () => {
    const headers = ['User', 'Challenge', 'Flag', 'Correct', 'Points', 'Attempt', 'Time'];
    const rows = filteredSubmissions.map((sub) => [
      sub.users?.username || 'Unknown',
      sub.challenges?.title || 'Unknown',
      sub.submitted_flag,
      sub.is_correct ? 'Yes' : 'No',
      sub.points_awarded || 0,
      sub.attempt_number,
      new Date(sub.submitted_at).toISOString(),
    ]);

    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `submissions-${Date.now()}.csv`;
    a.click();
    toast.success('Submissions exported');
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              All ({submissions.length})
            </button>
            <button
              onClick={() => setFilter('correct')}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === 'correct'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Correct ({submissions.filter((s) => s.is_correct).length})
            </button>
            <button
              onClick={() => setFilter('incorrect')}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === 'incorrect'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Incorrect ({submissions.filter((s) => !s.is_correct).length})
            </button>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search user or challenge..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 md:w-64 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
            />
            <button
              onClick={exportToCSV}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition"
            >
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-900 border-b border-gray-700">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">User</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Challenge</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Flag</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">Result</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">Attempt</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Time</th>
              </tr>
            </thead>
            <tbody>
              {filteredSubmissions.map((submission) => (
                <tr
                  key={submission.id}
                  className="border-b border-gray-700 hover:bg-gray-700/50 transition"
                >
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-white text-sm">
                        {submission.users?.username || 'Unknown'}
                      </p>
                      <p className="text-xs text-gray-500">{submission.users?.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-white text-sm">
                        {submission.challenges?.title || 'Unknown'}
                      </p>
                      <p className="text-xs text-gray-500">{submission.challenges?.category}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-xs bg-gray-900 px-2 py-1 rounded text-gray-400 font-mono">
                      {submission.submitted_flag.substring(0, 30)}
                      {submission.submitted_flag.length > 30 ? '...' : ''}
                    </code>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      {submission.is_correct ? (
                        <div className="flex items-center space-x-2 bg-green-500/20 text-green-400 border border-green-500/30 px-3 py-1 rounded">
                          <Check className="h-4 w-4" />
                          <span className="text-sm font-semibold">+{submission.points_awarded}</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2 bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded">
                          <X className="h-4 w-4" />
                          <span className="text-sm font-semibold">Wrong</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-gray-400 text-sm">#{submission.attempt_number}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {formatDistanceToNow(new Date(submission.submitted_at), { addSuffix: true })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredSubmissions.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <p className="text-xl">No submissions found</p>
          </div>
        )}
      </div>
    </div>
  );
}
