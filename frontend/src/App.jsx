import React from 'react';
import Analyzer from './components/Analyzer';
import Chat from './components/Chat';

function App() {
  return (
    <div className="min-h-screen bg-black text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">
              S
            </div>
            <h1 className="text-xl font-black tracking-tighter text-white">
              SECURE<span className="text-blue-500">WALLET</span> AI
            </h1>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Mainnet Guard Active
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Analysis (Takes up 7/12 of the space) */}
          <div className="lg:col-span-7 space-y-6">
            <section>
              <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">
                Risk Assessment
              </h2>
              <Analyzer />
            </section>
          </div>

          {/* Right Column: Chat & Info (Takes up 5/12 of the space) */}
          <div className="lg:col-span-5 space-y-6">
            <section>
              <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">
                AI Knowledge Base
              </h2>
              <Chat />
            </section>

            {/* Security Tip Card */}
            <div className="p-6 bg-blue-900/10 border border-blue-500/20 rounded-2xl">
              <h3 className="text-blue-400 font-bold mb-2 flex items-center gap-2">
                🛡️ Security Protocol
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Always verify the contract address on Etherscan before signing "Unlimited Approval" transactions. Our AI flags these as High Risk by default.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;