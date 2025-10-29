import React from 'react';

const EXAMPLE_PROMPTS = [
  { text: 'Create an obby game with checkpoints and leaderboard', icon: '🎮' },
  { text: 'Build a gun system with realistic recoil and bullet physics', icon: '🔫' },
  { text: 'Make a custom character animation controller', icon: '🕺' },
  { text: 'Create a shop GUI with data persistence', icon: '🛒' },
  { text: 'Build a team-based game with player spawning system', icon: '👥' },
  { text: 'Make a proximity prompt interaction system', icon: '💬' },
  { text: 'Create a inventory system with drag-and-drop UI', icon: '🎒' },
  { text: 'Build a round-based game manager with intermissions', icon: '⏱️' },
];

export function ExamplePrompts(sendMessage?: { (event: React.UIEvent, messageInput?: string): void | undefined }) {
  return (
    <div id="examples" className="relative flex flex-col gap-9 w-full max-w-5xl mx-auto flex justify-center mt-8 px-4">
      {/* Hero Section */}
      <div className="text-center mb-6 animate-fade-in">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-accent-500 via-accent-400 to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
          Roblox Studio AI Assistant
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Build amazing Roblox games with AI-powered code generation. From obby courses to FPS systems, create anything
          with natural language.
        </p>
      </div>

      {/* Example Prompts Grid */}
      <div className="mb-4 text-center">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Try These Examples</h2>
      </div>
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-3"
        style={{
          animation: '.25s ease-out 0s 1 _fade-and-move-in_g2ptj_1 forwards',
        }}
      >
        {EXAMPLE_PROMPTS.map((examplePrompt, index: number) => {
          return (
            <button
              key={index}
              onClick={(event) => {
                sendMessage?.(event, examplePrompt.text);
              }}
              className="group relative overflow-hidden border border-white/10 rounded-xl bg-gray-900/50 hover:bg-gray-800/70 backdrop-blur-sm text-left px-4 py-3.5 transition-all duration-300 hover:scale-[1.02] hover:border-accent-500/50 hover:shadow-lg hover:shadow-accent-500/20"
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {examplePrompt.icon}
                </div>
                <span className="text-sm text-gray-200 group-hover:text-white font-medium transition-colors">
                  {examplePrompt.text}
                </span>
              </div>
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-accent-600/0 via-accent-500/0 to-blue-600/0 group-hover:from-accent-600/5 group-hover:via-accent-500/5 group-hover:to-blue-600/5 transition-all duration-300" />
            </button>
          );
        })}
      </div>

      {/* Feature highlights */}
      <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <span className="text-green-400">✓</span>
          <span>Lua Script Generation</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-green-400">✓</span>
          <span>Advanced Game Systems</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-green-400">✓</span>
          <span>UI/UX Design</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-green-400">✓</span>
          <span>Roblox Best Practices</span>
        </div>
      </div>
    </div>
  );
}
