'use client';

import { useState, useEffect } from 'react';
import { X, Flag, HelpCircle, Download, ExternalLink, FileText, Calendar, Award, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import FlagSubmissionModal from './FlagSubmissionModal';
import HintsModal from './HintsModal';
import toast from 'react-hot-toast';

interface ChallengeDetailModalProps {
  challenge: any;
  isSolved: boolean;
  userId: string;
  onClose: () => void;
}

interface Attachment {
  id: number;
  file_name: string;
  file_url: string;
  file_size: number;
  mime_type: string;
}

export default function ChallengeDetailModal({ challenge, isSolved, userId, onClose }: ChallengeDetailModalProps) {
  const [showFlagModal, setShowFlagModal] = useState(false);
  const [showHintsModal, setShowHintsModal] = useState(false);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [hints, setHints] = useState<any[]>([]);
  const [loadingAttachments, setLoadingAttachments] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    fetchChallengeDetails();
  }, []);

  const fetchChallengeDetails = async () => {
    try {
      // Fetch attachments
      const { data: attachmentsData, error: attachmentsError } = await supabase
        .from('challenge_attachments')
        .select('*')
        .eq('challenge_id', challenge.id);

      if (attachmentsError) {
        console.error('Error fetching attachments:', attachmentsError);
      } else if (attachmentsData) {
        setAttachments(attachmentsData);
      }

      // Fetch hints count (not the actual hints)
      const { data: hintsData, error: hintsError } = await supabase
        .from('hints')
        .select('id, penalty_points')
        .eq('challenge_id', challenge.id);

      if (!hintsError && hintsData) {
        setHints(hintsData);
      }
    } catch (error) {
      console.error('Error fetching challenge details:', error);
    } finally {
      setLoadingAttachments(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const handleDownload = async (attachment: Attachment) => {
    try {
      window.open(attachment.file_url, '_blank');
      toast.success(`Downloading ${attachment.file_name}`);
    } catch (error) {
      toast.error('Failed to download file');
    }
  };

  const difficultyStyles: Record<string, string> = {
    easy: 'difficulty-easy',
    medium: 'difficulty-medium',
    hard: 'difficulty-hard',
    insane: 'difficulty-insane',
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-gray-800 border border-gray-700 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-slide-in">
          {/* Header */}
          <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-6 flex items-start justify-between z-10">
            <div className="flex-1 pr-8">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-white">{challenge.title}</h2>
                {isSolved && (
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    SOLVED ✓
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-gray-400 text-sm flex items-center gap-1">
                  <FileText className="h-4 w-4" />
                  {challenge.category}
                </span>
                <span className={`px-3 py-1 rounded text-xs font-semibold ${difficultyStyles[challenge.difficulty.toLowerCase()] || 'bg-gray-700 text-gray-300'}`}>
                  {challenge.difficulty.toUpperCase()}
                </span>
                <span className="text-yellow-500 font-bold flex items-center gap-1">
                  <Award className="h-4 w-4" />
                  {challenge.points} points
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition flex-shrink-0"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Challenge Description
              </h3>
              <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
                <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                  {challenge.description}
                </p>
              </div>
            </div>

            {/* Challenge Link (if exists) */}
            {challenge.challenge_url && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <ExternalLink className="h-5 w-5" />
                  Challenge Link
                </h3>
                <a
                  href={challenge.challenge_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open Challenge
                </a>
              </div>
            )}

            {/* Files & Attachments */}
            {(attachments.length > 0 || challenge.file_url) && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Files & Attachments
                </h3>
                <div className="space-y-2">
                  {/* Legacy file_url support */}
                  {challenge.file_url && (
                    <a
                      href={challenge.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between bg-gray-900 border border-gray-700 rounded-lg p-4 hover:bg-gray-800 transition group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-600 p-2 rounded">
                          <FileText className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="text-white font-medium">Challenge File</p>
                          <p className="text-sm text-gray-400">Click to download</p>
                        </div>
                      </div>
                      <Download className="h-5 w-5 text-gray-400 group-hover:text-white transition" />
                    </a>
                  )}

                  {/* Challenge attachments */}
                  {attachments.map((attachment) => (
                    <button
                      key={attachment.id}
                      onClick={() => handleDownload(attachment)}
                      className="w-full flex items-center justify-between bg-gray-900 border border-gray-700 rounded-lg p-4 hover:bg-gray-800 transition group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-600 p-2 rounded">
                          <FileText className="h-5 w-5 text-white" />
                        </div>
                        <div className="text-left">
                          <p className="text-white font-medium">{attachment.file_name}</p>
                          <p className="text-sm text-gray-400">
                            {formatFileSize(attachment.file_size)} • {attachment.mime_type || 'File'}
                          </p>
                        </div>
                      </div>
                      <Download className="h-5 w-5 text-gray-400 group-hover:text-white transition" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Hints Info */}
            {hints.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <HelpCircle className="h-5 w-5" />
                  Hints Available
                </h3>
                <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white">
                        {hints.length} hint{hints.length > 1 ? 's' : ''} available for this challenge
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        Revealing hints will deduct points from your score
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Challenge Info */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Challenge Information
              </h3>
              <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-400">Category</p>
                  <p className="text-white font-medium capitalize">{challenge.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Difficulty</p>
                  <p className="text-white font-medium capitalize">{challenge.difficulty}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Points</p>
                  <p className="text-white font-medium">{challenge.points}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Status</p>
                  <p className={`font-medium ${isSolved ? 'text-green-500' : 'text-yellow-500'}`}>
                    {isSolved ? 'Completed' : 'Not Solved'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions Footer */}
          <div className="sticky bottom-0 bg-gray-800 border-t border-gray-700 p-6">
            <div className="flex gap-3">
              <button
                onClick={() => setShowFlagModal(true)}
                disabled={isSolved}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                  isSolved
                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                <Flag className="h-5 w-5" />
                {isSolved ? 'Already Solved' : 'Submit Flag'}
              </button>

              {hints.length > 0 && (
                <button
                  onClick={() => setShowHintsModal(true)}
                  disabled={isSolved}
                  className="px-6 py-3 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:text-gray-600 text-white rounded-lg transition flex items-center gap-2"
                >
                  <HelpCircle className="h-5 w-5" />
                  View Hints ({hints.length})
                </button>
              )}

              <button
                onClick={onClose}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {showFlagModal && (
        <FlagSubmissionModal
          challenge={challenge}
          userId={userId}
          onClose={() => {
            setShowFlagModal(false);
          }}
        />
      )}

      {showHintsModal && (
        <HintsModal
          challengeId={challenge.id}
          userId={userId}
          onClose={() => setShowHintsModal(false)}
        />
      )}
    </>
  );
}
