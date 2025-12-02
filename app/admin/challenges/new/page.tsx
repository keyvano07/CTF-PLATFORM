'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Upload, X, FileText, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';

const CATEGORIES = [
  { value: 'web', label: 'Web Exploitation', description: 'SQL Injection, XSS, CSRF, etc.' },
  { value: 'binary', label: 'Binary Exploitation', description: 'Buffer overflow, ROP, pwn' },
  { value: 'crypto', label: 'Cryptography', description: 'Encryption, hashing, ciphers' },
  { value: 'reverse', label: 'Reverse Engineering', description: 'Binary analysis, decompilation' },
  { value: 'forensics', label: 'Forensics', description: 'File analysis, memory dumps' },
  { value: 'osint', label: 'OSINT', description: 'Open Source Intelligence' },
  { value: 'misc', label: 'Miscellaneous', description: 'Other challenges' },
];

const DIFFICULTIES = [
  { value: 'easy', label: 'Easy', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  { value: 'medium', label: 'Medium', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  { value: 'hard', label: 'Hard', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  { value: 'insane', label: 'Insane', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
];

interface Hint {
  id: string;
  text: string;
  penalty: number;
}

export default function NewChallengePage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('web');
  const [difficulty, setDifficulty] = useState('easy');
  const [points, setPoints] = useState(100);
  const [flag, setFlag] = useState('');
  const [challengeUrl, setChallengeUrl] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [files, setFiles] = useState<File[]>([]);
  const [hints, setHints] = useState<Hint[]>([]);
  const [connectionInfo, setConnectionInfo] = useState('');
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const supabase = createClient();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const addHint = () => {
    setHints(prev => [...prev, { id: Date.now().toString(), text: '', penalty: 10 }]);
  };

  const updateHint = (id: string, field: 'text' | 'penalty', value: string | number) => {
    setHints(prev => prev.map(hint => 
      hint.id === id ? { ...hint, [field]: value } : hint
    ));
  };

  const removeHint = (id: string) => {
    setHints(prev => prev.filter(hint => hint.id !== id));
  };

  const uploadFiles = async (challengeId: string, userId: string) => {
    const uploadedFiles = [];
    
    for (const file of files) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${challengeId}/${Date.now()}_${file.name}`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('challenge-attachments')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('challenge-attachments')
        .getPublicUrl(fileName);

      const { error: attachmentError } = await supabase
        .from('challenge_attachments')
        .insert({
          challenge_id: challengeId,
          file_name: file.name,
          file_path: fileName,
          file_url: publicUrl,
          file_size: file.size,
          mime_type: file.type || '',
          uploaded_by: userId
        } as any);

      if (attachmentError) throw attachmentError;
      
      uploadedFiles.push({ name: file.name, url: publicUrl });
    }
    
    return uploadedFiles;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !description || !flag) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const hintsJson = hints.length > 0 ? hints.map(h => ({
        text: h.text,
        penalty: h.penalty
      })) : null;

      const { data: challengeData, error: challengeError } = await supabase
        .from('challenges')
        .insert({
          title,
          description,
          category,
          difficulty,
          points,
          flag,
          challenge_url: challengeUrl || null,
          is_active: isActive,
          hints: hintsJson
        } as any)
        .select()
        .single();

      if (challengeError) throw challengeError;
      if (!challengeData) throw new Error('Failed to create challenge');

      const challenge = challengeData as any;

      if (files.length > 0) {
        await uploadFiles(challenge.id, user.id);
      }

      if (hints.length > 0) {
        const hintsData = hints.map(hint => ({
          challenge_id: challenge.id,
          hint_text: hint.text,
          penalty_points: hint.penalty,
          created_by: user.id
        }));

        const { error: hintsError } = await supabase
          .from('hints')
          .insert(hintsData as any);

        if (hintsError) console.error('Hints error:', hintsError);
      }

      toast.success('Challenge created successfully!');
      router.push('/admin/challenges');
      router.refresh();
    } catch (error: any) {
      console.error('Error creating challenge:', error);
      toast.error(error.message || 'Failed to create challenge');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Create New Challenge</h1>
          <p className="text-gray-400 mt-1">Add a new CTF challenge</p>
        </div>
        <Link
          href="/admin/challenges"
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition"
        >
          Cancel
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                placeholder="e.g., SQL Injection Basics"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Category <span className="text-red-400">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">
                {CATEGORIES.find(c => c.value === category)?.description}
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={6}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
              placeholder="Describe the challenge, what players need to do, and any important information..."
            />
            <p className="text-xs text-gray-500 mt-1">
              Supports markdown formatting
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Difficulty <span className="text-red-400">*</span>
              </label>
              <div className="space-y-2">
                {DIFFICULTIES.map(diff => (
                  <label key={diff.value} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="difficulty"
                      value={diff.value}
                      checked={difficulty === diff.value}
                      onChange={(e) => setDifficulty(e.target.value)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className={`px-3 py-1 rounded text-sm font-semibold border ${diff.color}`}>
                      {diff.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Points <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                value={points}
                onChange={(e) => setPoints(parseInt(e.target.value))}
                required
                min="1"
                step="1"
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
              />
              <p className="text-xs text-gray-500 mt-1">
                Points awarded on solve
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Status
              </label>
              <label className="flex items-center space-x-3 cursor-pointer mt-3">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-white">Active (visible to users)</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Flag <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={flag}
              onChange={(e) => setFlag(e.target.value)}
              required
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white font-mono"
              placeholder="flag{example_flag_here}"
            />
            <p className="text-xs text-gray-500 mt-1">
              The correct flag users need to submit (case-sensitive)
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Challenge URL <span className="text-gray-500">(Optional)</span>
            </label>
            <input
              type="url"
              value={challengeUrl}
              onChange={(e) => setChallengeUrl(e.target.value)}
              placeholder="https://challenge-instance.example.com"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
            />
            <p className="text-xs text-gray-500 mt-1">
              External URL for web challenges, cloud instances, or live environments
            </p>
          </div>

          {(category === 'binary' || category === 'web') && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Connection Information
              </label>
              <input
                type="text"
                value={connectionInfo}
                onChange={(e) => setConnectionInfo(e.target.value)}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white font-mono"
                placeholder={category === 'binary' ? 'nc ctf.example.com 1337' : 'http://challenge.ctf.example.com:8080'}
              />
              <p className="text-xs text-gray-500 mt-1">
                {category === 'binary' 
                  ? 'Netcat connection string for remote exploitation' 
                  : 'URL where the challenge is hosted'}
              </p>
            </div>
          )}
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">Challenge Files</h3>
              <p className="text-sm text-gray-400">Upload files for users to download</p>
            </div>
          </div>

          <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-blue-500 transition">
            <input
              type="file"
              multiple
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <Upload className="h-12 w-12 mx-auto text-gray-400 mb-3" />
              <p className="text-white font-medium mb-1">Click to upload files</p>
              <p className="text-sm text-gray-400">
                Supports: binaries, archives, images, documents, etc.
              </p>
            </label>
          </div>

          {files.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-gray-400">Selected files:</p>
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-900 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-blue-400" />
                    <div>
                      <p className="text-white text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-gray-500">
                        {(file.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="p-1 hover:bg-gray-800 rounded transition"
                  >
                    <X className="h-4 w-4 text-gray-400" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">Hints</h3>
              <p className="text-sm text-gray-400">Optional hints with point penalties</p>
            </div>
            <button
              type="button"
              onClick={addHint}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              <Plus className="h-4 w-4" />
              <span>Add Hint</span>
            </button>
          </div>

          {hints.length > 0 && (
            <div className="space-y-3">
              {hints.map((hint, index) => (
                <div key={hint.id} className="flex items-start space-x-3 p-4 bg-gray-900 rounded-lg">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-gray-400 font-semibold">#{index + 1}</span>
                      <input
                        type="text"
                        value={hint.text}
                        onChange={(e) => updateHint(hint.id, 'text', e.target.value)}
                        placeholder="Enter hint text"
                        className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white text-sm"
                      />
                    </div>
                    <div className="flex items-center space-x-3">
                      <label className="text-sm text-gray-400">Penalty:</label>
                      <input
                        type="number"
                        value={hint.penalty}
                        onChange={(e) => updateHint(hint.id, 'penalty', parseInt(e.target.value))}
                        min="0"
                        className="w-24 px-3 py-2 bg-gray-800 border border-gray-700 rounded text-white text-sm"
                      />
                      <span className="text-sm text-gray-400">points</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeHint(hint.id)}
                    className="p-2 hover:bg-gray-800 rounded transition"
                  >
                    <Trash2 className="h-4 w-4 text-red-400" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-end space-x-4">
          <Link
            href="/admin/challenges"
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold rounded-lg transition"
          >
            {loading ? 'Creating...' : 'Create Challenge'}
          </button>
        </div>
      </form>
    </div>
  );
}
