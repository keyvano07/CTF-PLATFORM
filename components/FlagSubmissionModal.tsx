'use client';

import { useState, useEffect } from 'react';
import { X, AlertTriangle, CheckCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface FlagSubmissionModalProps {
  challenge: any;
  userId: string;
  onClose: () => void;
}

export default function FlagSubmissionModal({ challenge, userId, onClose }: FlagSubmissionModalProps) {
  const [flag, setFlag] = useState('');
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [cooldown, setCooldown] = useState(0);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    checkAttempts();
  }, []);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const checkAttempts = async () => {
    const oneMinuteAgo = new Date(Date.now() - 60000).toISOString();
    const { data, error } = await supabase
      .from('submissions')
      .select('id')
      .eq('user_id', userId)
      .eq('challenge_id', challenge.id)
      .gte('submitted_at', oneMinuteAgo);

    if (!error && data) {
      setAttempts(data.length);
      if (data.length >= 5) {
        setCooldown(60);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (cooldown > 0) {
      toast.error(`Please wait ${cooldown} seconds before trying again`);
      return;
    }

    if (attempts >= 5) {
      toast.error('Too many attempts. Please wait 1 minute.');
      setCooldown(60);
      return;
    }

    setLoading(true);

    try {
      // Check if flag format is valid (starts with flag{)
      if (!flag.startsWith('flag{') || !flag.endsWith('}')) {
        toast.error('Invalid flag format! Flag should be in format: flag{...}');
        setLoading(false);
        return;
      }

      const isCorrect = flag.trim() === challenge.flag.trim();

      // Get attempt number
      const { data: prevSubmissions } = await supabase
        .from('submissions')
        .select('attempt_number')
        .eq('user_id', userId)
        .eq('challenge_id', challenge.id)
        .order('attempt_number', { ascending: false })
        .limit(1);

      const attemptNumber = ((prevSubmissions as any)?.[0]?.attempt_number || 0) + 1;

      // Record submission
      const { error: submissionError } = await supabase.from('submissions').insert({
        user_id: userId,
        challenge_id: challenge.id,
        submitted_flag: flag,
        is_correct: isCorrect,
        points_awarded: isCorrect ? challenge.points : 0,
        attempt_number: attemptNumber,
      } as any);

      if (submissionError) throw submissionError;

      if (isCorrect) {
        // Update user progress
        const { error: progressError } = await supabase.from('user_progress').upsert({
          user_id: userId,
          challenge_id: challenge.id,
          is_completed: true,
          completed_at: new Date().toISOString(),
          total_attempts: attemptNumber,
        } as any);

        if (progressError) throw progressError;

        toast.success(`Correct! You earned ${challenge.points} points! 🎉`);
        router.refresh();
        onClose();
      } else {
        toast.error('Incorrect flag. Try again!');
        setAttempts(prev => prev + 1);
        await checkAttempts();
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit flag');
    } finally {
      setLoading(false);
      setFlag('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 border border-gray-700 rounded-lg max-w-md w-full p-6 animate-slide-in">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Submit Flag</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mb-4">
          <h4 className="text-lg font-semibold text-white mb-2">{challenge.title}</h4>
          <p className="text-sm text-gray-400">{challenge.category} • {challenge.points} points</p>
        </div>

        {/* Rate Limiting Warning */}
        {attempts > 0 && (
          <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-start space-x-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="text-yellow-500 font-semibold">
                {5 - attempts} attempts remaining
              </p>
              <p className="text-gray-400 text-xs mt-1">
                After 5 failed attempts, you'll have a 1-minute cooldown
              </p>
            </div>
          </div>
        )}

        {cooldown > 0 && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-red-500 font-semibold text-sm">
              Too many attempts. Wait {cooldown} seconds
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Flag
            </label>
            <input
              type="text"
              value={flag}
              onChange={(e) => setFlag(e.target.value)}
              placeholder="flag{...}"
              required
              disabled={cooldown > 0}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white font-mono disabled:opacity-50"
            />
            <p className="text-xs text-gray-500 mt-2">
              Format: flag{'{your_answer_here}'}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading || cooldown > 0}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition"
            >
              {loading ? 'Submitting...' : cooldown > 0 ? `Wait ${cooldown}s` : 'Submit'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
