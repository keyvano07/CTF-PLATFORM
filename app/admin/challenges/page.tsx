import { createServerSupabaseClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import ChallengeManagementTable from '@/components/admin/ChallengeManagementTable';

export const revalidate = 0;

export default async function ChallengesManagementPage() {
  const supabase = await createServerSupabaseClient();

  const { data: challenges } = await supabase
    .from('challenges')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Challenge Management</h1>
          <p className="text-gray-400 mt-1">Create, edit, and manage CTF challenges</p>
        </div>
        <Link
          href="/admin/challenges/new"
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition"
        >
          <Plus className="h-5 w-5" />
          <span>New Challenge</span>
        </Link>
      </div>

      <ChallengeManagementTable challenges={challenges || []} />
    </div>
  );
}
