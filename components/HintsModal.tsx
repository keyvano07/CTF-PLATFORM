'use client';

import { useState, useEffect } from 'react';
import { X, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';

interface HintsModalProps {
  challengeId: string;
  userId: string;
  onClose: () => void;
}

interface Hint {
  id: number;
  hint_text: string;
  penalty_points: number;
}

export default function HintsModal({ challengeId, userId, onClose }: HintsModalProps) {
  const [hints, setHints] = useState<Hint[]>([]);
  const [revealedHints, setRevealedHints] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    fetchHints();
  }, []);

  const fetchHints = async () => {
    // Fetch hints for this challenge
    const { data: hintsData } = await supabase
      .from('hints')
      .select('*')
      .eq('challenge_id', challengeId)
      .order('penalty_points', { ascending: true });

    // Fetch revealed hints for this user
    const { data: revealedData } = await supabase
      .from('hint_reveals')
      .select('hint_id')
      .eq('user_id', userId);

    if (hintsData) setHints(hintsData);
    if (revealedData) setRevealedHints(revealedData.map((r: any) => r.hint_id));
  };

  const revealHint = async (hintId: number, penaltyPoints: number) => {
    if (loading) return;
    setLoading(true);

    try {
      // Record hint reveal
      const { error: revealError } = await supabase.from('hint_reveals').insert({
        user_id: userId,
        hint_id: hintId,
        penalty_applied: penaltyPoints,
      } as any);

      if (revealError) throw revealError;

      // Apply penalty using database function
      const { error: penaltyError } = await supabase.rpc('apply_hint_penalty', {
        user_id: userId,
        penalty_points: penaltyPoints,
      } as any);

      if (penaltyError) throw penaltyError;

      setRevealedHints([...revealedHints, hintId]);
      toast.success(`Hint revealed! -${penaltyPoints} points penalty applied`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to reveal hint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 border border-gray-700 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 animate-slide-in">
        <div className="flex items-center justify-between mb-6 sticky top-0 bg-gray-800 pb-4">
          <h3 className="text-xl font-bold text-white">Challenge Hints</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {hints.length === 0 ? (
          <div className="text-center py-8">
            <AlertCircle className="h-12 w-12 text-gray-500 mx-auto mb-3" />
            <p className="text-gray-400">No hints available for this challenge</p>
          </div>
        ) : (
          <div className="space-y-4">
            {hints.map((hint, index) => {
              const isRevealed = revealedHints.includes(hint.id);
              
              return (
                <div
                  key={hint.id}
                  className="bg-gray-900 border border-gray-700 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-semibold text-gray-400">
                        Hint #{index + 1}
                      </span>
                      <span className="text-xs px-2 py-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded">
                        -{hint.penalty_points} pts
                      </span>
                    </div>
                  </div>

                  {isRevealed ? (
                    <p className="text-white">{hint.hint_text}</p>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-gray-500">
                        <EyeOff className="h-4 w-4" />
                        <p className="text-sm">Hint hidden - reveal to view</p>
                      </div>
                      <button
                        onClick={() => revealHint(hint.id, hint.penalty_points)}
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition flex items-center justify-center space-x-2"
                      >
                        <Eye className="h-4 w-4" />
                        <span>
                          Reveal Hint (-{hint.penalty_points} points)
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-6 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
          <p className="text-sm text-yellow-500">
            <strong>Note:</strong> Revealing hints will deduct points from your total score. Think carefully before revealing!
          </p>
        </div>
      </div>
    </div>
  );
}
