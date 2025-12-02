import { Trophy, Target, Award, TrendingUp } from 'lucide-react';

interface UserStatsProps {
  profile: any;
}

export default function UserStats({ profile }: UserStatsProps) {
  const stats = [
    {
      label: 'Total Points',
      value: profile?.total_points || 0,
      icon: Trophy,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      label: 'Challenges Solved',
      value: profile?.challenges_solved || 0,
      icon: Target,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'Rank',
      value: `#${profile?.rank_position || 'N/A'}`,
      icon: Award,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      label: 'Status',
      value: profile?.is_active ? 'Active' : 'Inactive',
      icon: TrendingUp,
      color: profile?.is_active ? 'text-green-500' : 'text-red-500',
      bgColor: profile?.is_active ? 'bg-green-500/10' : 'bg-red-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition animate-slide-in"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
            <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
              <stat.icon className="h-6 w-6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
