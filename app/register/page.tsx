'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [registrationType, setRegistrationType] = useState<'individual' | 'team'>('individual');
  const [teamName, setTeamName] = useState('');
  const [teamCode, setTeamCode] = useState('');
  const [joinExisting, setJoinExisting] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Create auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username,
          },
        },
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error('Failed to create user');

      // 2. Create user record
      const { error: userError } = await supabase.from('users').insert({
        id: authData.user.id,
        email,
        username,
        role: 'user',
      } as any);

      if (userError) throw userError;

      // 3. Handle team logic
      let teamId = null;
      if (registrationType === 'team') {
        if (joinExisting && teamCode) {
          // Join existing team
          const { data: team, error: teamError } = await supabase
            .from('teams')
            .select('id')
            .eq('invite_code', teamCode)
            .single();

          if (teamError || !team) throw new Error('Invalid team code');
          teamId = (team as any).id;
        } else if (teamName) {
          // Create new team
          const slug = teamName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          const { data: newTeam, error: teamError } = await supabase
            .from('teams')
            .insert({
              name: teamName,
              slug,
              created_by: authData.user.id,
            } as any)
            .select('id')
            .single();

          if (teamError) throw teamError;
          teamId = (newTeam as any).id;
        }
      }

      // 4. Create profile
      const { error: profileError } = await supabase.from('profiles').insert({
        id: authData.user.id,
        email,
        username,
        team_id: teamId,
      } as any);

      if (profileError) throw profileError;

      toast.success('Registration successful! Please check your email for verification.');
      router.push('/login');
    } catch (error: any) {
      toast.error(error.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
            <p className="text-gray-400">Join the CTF competition</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                  placeholder="hacker123"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                placeholder="••••••••"
              />
            </div>

            {/* Registration Type */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Registration Type
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setRegistrationType('individual')}
                  className={`flex-1 py-3 px-4 rounded-lg border transition ${
                    registrationType === 'individual'
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-gray-900 border-gray-700 text-gray-300 hover:border-gray-600'
                  }`}
                >
                  Individual
                </button>
                <button
                  type="button"
                  onClick={() => setRegistrationType('team')}
                  className={`flex-1 py-3 px-4 rounded-lg border transition ${
                    registrationType === 'team'
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-gray-900 border-gray-700 text-gray-300 hover:border-gray-600'
                  }`}
                >
                  Team
                </button>
              </div>
            </div>

            {/* Team Options */}
            {registrationType === 'team' && (
              <div className="space-y-4 p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setJoinExisting(false)}
                    className={`flex-1 py-2 px-3 rounded text-sm transition ${
                      !joinExisting
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    Create New Team
                  </button>
                  <button
                    type="button"
                    onClick={() => setJoinExisting(true)}
                    className={`flex-1 py-2 px-3 rounded text-sm transition ${
                      joinExisting
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    Join Existing Team
                  </button>
                </div>

                {joinExisting ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Team Invite Code
                    </label>
                    <input
                      type="text"
                      value={teamCode}
                      onChange={(e) => setTeamCode(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                      placeholder="abc123de"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Team Name
                    </label>
                    <input
                      type="text"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 text-white"
                      placeholder="Elite Hackers"
                    />
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 ease-in-out transform hover:scale-[1.02]"
            >
              {loading ? 'Creating Account...' : 'Register'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-400">
            Already have an account?{' '}
            <Link href="/login" className="text-blue-400 hover:text-blue-300">
              Login here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
