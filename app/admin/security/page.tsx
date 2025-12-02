import { createServerSupabaseClient } from '@/lib/supabase/server';
import SecurityMonitor from '@/components/admin/SecurityMonitor';

export const revalidate = 5;

export default async function SecurityPage() {
  const supabase = await createServerSupabaseClient();

  // Detect brute force attempts (5+ failed submissions in 1 minute)
  const oneMinuteAgo = new Date(Date.now() - 60000).toISOString();
  
  const { data: recentFailures } = await supabase
    .from('submissions')
    .select(`
      user_id,
      users:user_id (username, email),
      challenge_id,
      challenges:challenge_id (title)
    `)
    .eq('is_correct', false)
    .gte('submitted_at', oneMinuteAgo);

  // Group by user and challenge to find brute force attempts
  const bruteForceAttempts: Record<string, any> = {};
  recentFailures?.forEach((failure: any) => {
    const key = `${failure.user_id}-${failure.challenge_id}`;
    if (!bruteForceAttempts[key]) {
      bruteForceAttempts[key] = {
        user: failure.users,
        challenge: failure.challenges,
        count: 0,
      };
    }
    bruteForceAttempts[key].count++;
  });

  const suspiciousActivity = Object.values(bruteForceAttempts).filter(
    (attempt: any) => attempt.count >= 5
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Security Monitor</h1>
        <p className="text-gray-400 mt-1">Monitor and prevent malicious activities</p>
      </div>

      <SecurityMonitor suspiciousActivity={suspiciousActivity} />
    </div>
  );
}
