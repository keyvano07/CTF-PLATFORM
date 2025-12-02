import EditChallengeForm from '@/components/admin/EditChallengeForm';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function EditChallengePage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createServerSupabaseClient();
  const { id } = await params;

  const { data: challenge, error } = await supabase
    .from('challenges')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !challenge) {
    redirect('/admin/challenges');
  }

  const { data: attachments } = await supabase
    .from('challenge_attachments')
    .select('*')
    .eq('challenge_id', id);

  const { data: hints } = await supabase
    .from('hints')
    .select('*')
    .eq('challenge_id', id)
    .order('created_at', { ascending: true });

  return (
    <EditChallengeForm 
      challenge={challenge} 
      existingAttachments={attachments || []}
      existingHints={hints || []}
    />
  );
}
