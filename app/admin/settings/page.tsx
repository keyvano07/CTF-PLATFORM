import CompetitionSettings from '@/components/admin/CompetitionSettings';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Competition Settings</h1>
        <p className="text-gray-400 mt-1">Configure competition parameters and timing</p>
      </div>

      <CompetitionSettings />
    </div>
  );
}
