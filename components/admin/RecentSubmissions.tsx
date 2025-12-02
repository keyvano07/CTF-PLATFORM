import { Check, X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Submission {
  id: string;
  is_correct: boolean;
  submitted_at: string;
  users: { username: string; email: string } | null;
  challenges: { title: string; category: string } | null;
}

interface RecentSubmissionsProps {
  submissions: Submission[];
}

export default function RecentSubmissions({ submissions }: RecentSubmissionsProps) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Recent Submissions</h3>
      <div className="space-y-3">
        {submissions.length === 0 ? (
          <p className="text-gray-400 text-sm">No submissions yet</p>
        ) : (
          submissions.map((submission) => (
            <div
              key={submission.id}
              className="flex items-center justify-between p-3 bg-gray-900 rounded-lg border border-gray-700"
            >
              <div className="flex-1">
                <p className="text-white font-medium text-sm">
                  {submission.users?.username || 'Unknown User'}
                </p>
                <p className="text-gray-400 text-xs">
                  {submission.challenges?.title || 'Unknown Challenge'}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-xs text-gray-500">
                  {formatDistanceToNow(new Date(submission.submitted_at), { addSuffix: true })}
                </span>
                {submission.is_correct ? (
                  <Check className="h-5 w-5 text-green-500" />
                ) : (
                  <X className="h-5 w-5 text-red-500" />
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
