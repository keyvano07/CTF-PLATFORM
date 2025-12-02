import { createServerSupabaseClient } from '@/lib/supabase/server';
import SubmissionsLog from '@/components/admin/SubmissionsLog';

export const revalidate = 5;

export default async function SubmissionsPage() {
  const supabase = await createServerSupabaseClient();

  const { data: submissions } = await supabase
    .from('submissions')
    .select(`
      *,
      users:user_id (username, email),
      challenges:challenge_id (title, category, points)
    `)
    .order('submitted_at', { ascending: false })
    .limit(200);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Submissions Log</h1>
        <p className="text-gray-400 mt-1">Monitor all flag submissions and attempts</p>
      </div>

      <SubmissionsLog submissions={submissions || []} />
    </div>
  );
}
