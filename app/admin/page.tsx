import { createServerSupabaseClient } from '@/lib/supabase/server';
import { Users, Flag, Award, TrendingUp } from 'lucide-react';
import AdminStats from '@/components/admin/AdminStats';
import RecentSubmissions from '@/components/admin/RecentSubmissions';

export const revalidate = 10;

export default async function AdminDashboard() {
  const supabase = await createServerSupabaseClient();

  // Fetch statistics
  const [usersCount, challengesCount, submissionsCount, activeUsers] = await Promise.all([
    supabase.from('users').select('id', { count: 'exact', head: true }),
    supabase.from('challenges').select('id', { count: 'exact', head: true }),
    supabase.from('submissions').select('id', { count: 'exact', head: true }),
    supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('is_active', true),
  ]);

  const stats = [
    {
      label: 'Total Users',
      value: usersCount.count || 0,
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      label: 'Challenges',
      value: challengesCount.count || 0,
      icon: Flag,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'Total Submissions',
      value: submissionsCount.count || 0,
      icon: Award,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      label: 'Active Users',
      value: activeUsers.count || 0,
      icon: TrendingUp,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ];

  // Fetch recent submissions
  const { data: recentSubmissions } = await supabase
    .from('submissions')
    .select(`
      *,
      users:user_id (username, email),
      challenges:challenge_id (title, category)
    `)
    .order('created_at', { ascending: false })
    .limit(10);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
        <p className="text-gray-400 mt-1">Manage your CTF platform</p>
      </div>

      <AdminStats stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentSubmissions submissions={recentSubmissions || []} />
        
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <a
              href="/admin/challenges/new"
              className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition text-center"
            >
              Create New Challenge
            </a>
            <a
              href="/admin/submissions"
              className="block w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition text-center"
            >
              View All Submissions
            </a>
            <a
              href="/admin/users"
              className="block w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition text-center"
            >
              Manage Users
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
