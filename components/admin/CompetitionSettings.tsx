'use client';

import { useState } from 'react';
import { Save, Clock, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CompetitionSettings() {
  const [settings, setSettings] = useState({
    competitionName: 'CTF Competition 2025',
    startTime: '',
    endTime: '',
    scoreboardFreeze: '',
    maxTeamSize: 5,
    allowIndividual: true,
    dynamicScoring: false,
  });

  const handleSave = async () => {
    // In a real implementation, this would save to database
    toast.success('Settings saved successfully');
  };

  return (
    <div className="space-y-6">
      {/* Basic Info */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Basic Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Competition Name
            </label>
            <input
              type="text"
              value={settings.competitionName}
              onChange={(e) =>
                setSettings({ ...settings, competitionName: e.target.value })
              }
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white"
            />
          </div>
        </div>
      </div>

      {/* Timing */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Clock className="h-5 w-5 text-blue-500" />
          <h3 className="text-lg font-semibold text-white">Competition Timing</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Start Time
            </label>
            <input
              type="datetime-local"
              value={settings.startTime}
              onChange={(e) =>
                setSettings({ ...settings, startTime: e.target.value })
              }
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              End Time
            </label>
            <input
              type="datetime-local"
              value={settings.endTime}
              onChange={(e) =>
                setSettings({ ...settings, endTime: e.target.value })
              }
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Scoreboard Freeze
            </label>
            <input
              type="datetime-local"
              value={settings.scoreboardFreeze}
              onChange={(e) =>
                setSettings({ ...settings, scoreboardFreeze: e.target.value })
              }
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white"
            />
            <p className="text-xs text-gray-500 mt-1">
              Scoreboard will be frozen at this time
            </p>
          </div>
        </div>
      </div>

      {/* Team Settings */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Team Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Maximum Team Size
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={settings.maxTeamSize}
              onChange={(e) =>
                setSettings({ ...settings, maxTeamSize: parseInt(e.target.value) })
              }
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white"
            />
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
            <div>
              <p className="font-medium text-white">Allow Individual Participation</p>
              <p className="text-sm text-gray-400">Users can compete without a team</p>
            </div>
            <button
              onClick={() =>
                setSettings({ ...settings, allowIndividual: !settings.allowIndividual })
              }
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                settings.allowIndividual
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-700 text-gray-400'
              }`}
            >
              {settings.allowIndividual ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        </div>
      </div>

      {/* Scoring */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Scoring System</h3>
        <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
          <div>
            <p className="font-medium text-white">Dynamic Scoring</p>
            <p className="text-sm text-gray-400">
              Points decrease as more teams solve the challenge
            </p>
          </div>
          <button
            onClick={() =>
              setSettings({ ...settings, dynamicScoring: !settings.dynamicScoring })
            }
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              settings.dynamicScoring
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-400'
            }`}
          >
            {settings.dynamicScoring ? 'Enabled' : 'Disabled'}
          </button>
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition"
      >
        <Save className="h-5 w-5" />
        <span>Save Settings</span>
      </button>
    </div>
  );
}
