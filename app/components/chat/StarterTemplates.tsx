import React from 'react';

const StarterTemplates: React.FC = () => {
  const robloxFeatures = [
    { icon: '⚡', label: 'Lua Scripting', desc: 'Advanced Lua code generation' },
    { icon: '🎯', label: 'Game Systems', desc: 'Complete gameplay mechanics' },
    { icon: '🎨', label: 'UI Design', desc: 'Modern GUI creation' },
    { icon: '💾', label: 'Data Storage', desc: 'DataStore integration' },
    { icon: '🔧', label: 'Tools & Utilities', desc: 'Helper scripts & modules' },
    { icon: '🌐', label: 'Networking', desc: 'Client-server architecture' },
  ];

  return (
    <div className="flex flex-col items-center gap-6 mt-8">
      <div className="text-center mb-2">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-6">What You Can Build</h3>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full max-w-4xl">
        {robloxFeatures.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-2 p-4 rounded-lg bg-gray-900/30 border border-white/5 hover:border-accent-500/30 hover:bg-gray-800/40 transition-all duration-300 group"
          >
            <div className="text-3xl group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
            <div className="text-center">
              <div className="text-xs font-semibold text-gray-200 group-hover:text-white transition-colors">
                {feature.label}
              </div>
              <div className="text-xs text-gray-500 mt-1">{feature.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick stats */}
      <div className="flex gap-8 mt-4 text-center">
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-accent-400">10+</span>
          <span className="text-xs text-gray-500">Game Types</span>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-blue-400">100%</span>
          <span className="text-xs text-gray-500">Lua Compatible</span>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-cyan-400">∞</span>
          <span className="text-xs text-gray-500">Possibilities</span>
        </div>
      </div>
    </div>
  );
};

export default StarterTemplates;
