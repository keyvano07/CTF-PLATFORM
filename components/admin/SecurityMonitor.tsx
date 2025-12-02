import { Shield, AlertTriangle, Ban } from 'lucide-react';

interface SecurityMonitorProps {
  suspiciousActivity: any[];
}

export default function SecurityMonitor({ suspiciousActivity }: SecurityMonitorProps) {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-1">Brute Force Attempts</p>
              <p className="text-3xl font-bold text-red-500">{suspiciousActivity.length}</p>
            </div>
            <div className="bg-red-500/10 text-red-500 p-3 rounded-lg">
              <AlertTriangle className="h-8 w-8" />
            </div>
          </div>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-1">Blocked IPs</p>
              <p className="text-3xl font-bold text-yellow-500">0</p>
            </div>
            <div className="bg-yellow-500/10 text-yellow-500 p-3 rounded-lg">
              <Ban className="h-8 w-8" />
            </div>
          </div>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-1">Security Status</p>
              <p className="text-3xl font-bold text-green-500">Active</p>
            </div>
            <div className="bg-green-500/10 text-green-500 p-3 rounded-lg">
              <Shield className="h-8 w-8" />
            </div>
          </div>
        </div>
      </div>

      {/* Suspicious Activity */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Suspicious Activity (Last Minute)</h3>
        {suspiciousActivity.length === 0 ? (
          <div className="text-center py-8">
            <Shield className="h-12 w-12 text-green-500 mx-auto mb-3" />
            <p className="text-gray-400">No suspicious activity detected</p>
            <p className="text-sm text-gray-500 mt-1">System is secure</p>
          </div>
        ) : (
          <div className="space-y-3">
            {suspiciousActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-red-500/10 border border-red-500/30 rounded-lg"
              >
                <div>
                  <p className="font-semibold text-white">
                    {activity.user?.username || 'Unknown User'}
                  </p>
                  <p className="text-sm text-gray-400">
                    {activity.count} failed attempts on "{activity.challenge?.title}"
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                    ALERT
                  </span>
                  <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition text-sm">
                    Block User
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Security Configuration */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Security Configuration</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
            <div>
              <p className="font-medium text-white">Rate Limiting</p>
              <p className="text-sm text-gray-400">5 attempts per minute</p>
            </div>
            <span className="bg-green-500/20 text-green-400 border border-green-500/30 px-3 py-1 rounded text-sm font-semibold">
              ENABLED
            </span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
            <div>
              <p className="font-medium text-white">Brute Force Detection</p>
              <p className="text-sm text-gray-400">Auto-detect malicious patterns</p>
            </div>
            <span className="bg-green-500/20 text-green-400 border border-green-500/30 px-3 py-1 rounded text-sm font-semibold">
              ENABLED
            </span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
            <div>
              <p className="font-medium text-white">IP Blacklist</p>
              <p className="text-sm text-gray-400">Block malicious IPs</p>
            </div>
            <span className="bg-green-500/20 text-green-400 border border-green-500/30 px-3 py-1 rounded text-sm font-semibold">
              ENABLED
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
