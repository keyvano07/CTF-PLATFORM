import { createServerSupabaseClient } from '@/lib/supabase/server';
import ChallengeBoard from '@/components/ChallengeBoard';
import UserStats from '@/components/UserStats';

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <div>Not authenticated</div>;
  }

  // Fetch user stats
  const { data: profileData } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();
  
  const profile = profileData as any;

  // Fetch challenges
  const { data: challenges } = await supabase
    .from('challenges')
    .select('*')
    .eq('is_active', true)
    .order('points', { ascending: true });

  // Fetch user's solved challenges
  const { data: solvedChallenges } = await supabase
    .from('user_progress')
    .select('challenge_id')
    .eq('user_id', user.id)
    .eq('is_completed', true);

  const solvedIds = solvedChallenges?.map((s: any) => s.challenge_id) || [];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-2">
          Welcome back, {profile?.username}!
        </h1>
        <p className="text-gray-400">
          Ready to capture some flags?
        </p>
      </div>

      <UserStats profile={profile} />
      
      <ChallengeBoard 
        challenges={challenges || []} 
        solvedIds={solvedIds}
        userId={user?.id || ''}
      />
    </div>
  );
}
