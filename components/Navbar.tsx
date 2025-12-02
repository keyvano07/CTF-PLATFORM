'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';
import { LogOut, Trophy, Flag, Settings, LayoutDashboard } from 'lucide-react';
import toast from 'react-hot-toast';

interface NavbarProps {
  user: User;
  isAdmin: boolean;
}

export default function Navbar({ user, isAdmin }: NavbarProps) {
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success('Logged out successfully');
    router.push('/login');
    router.refresh();
  };

  return (
    <nav className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50 backdrop-blur-sm bg-opacity-90">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <Flag className="h-6 w-6 text-blue-500" />
            <span className="text-xl font-bold text-white">CTF Platform</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              href="/dashboard"
              className="flex items-center space-x-1 text-gray-300 hover:text-white transition"
            >
              <LayoutDashboard className="h-5 w-5" />
              <span>Challenges</span>
            </Link>

            <Link
              href="/dashboard/leaderboard"
              className="flex items-center space-x-1 text-gray-300 hover:text-white transition"
            >
              <Trophy className="h-5 w-5" />
              <span>Leaderboard</span>
            </Link>

            {isAdmin && (
              <Link
                href="/admin"
                className="flex items-center space-x-1 text-blue-400 hover:text-blue-300 transition"
              >
                <Settings className="h-5 w-5" />
                <span>Admin</span>
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 text-gray-300 hover:text-red-400 transition"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
