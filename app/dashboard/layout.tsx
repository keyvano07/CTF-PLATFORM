import { createServerSupabaseClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Navbar from '@/components/Navbar';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Fetch user role
  const { data: userData } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single();

  const isAdmin = (userData as any)?.role === 'admin';

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar user={user} isAdmin={isAdmin} />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
