import { createServerSupabaseClient } from '@/lib/supabase/server';
import LeaderboardTable from '@/components/LeaderboardTable';

export const revalidate = 30; // Revalidate every 30 seconds

export default async function LeaderboardPage() {
  const supabase = await createServerSupabaseClient();

  const { data: leaderboard } = await supabase
    .from('leaderboard')
    .select('*')
    .order('total_points', { ascending: false })
    .limit(100);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Leaderboard</h1>
          <p className="text-gray-400 mt-1">Top performers in the competition</p>
        </div>
        <div className="text-sm text-gray-500">
          Updates every 30 seconds
        </div>
      </div>

      <LeaderboardTable data={leaderboard || []} />
    </div>
  );
}
