import React from 'react';
import Analyzer from './components/Analyzer';
import { ethers } from 'ethers';
import Chat from './components/Chat';
import devclashAbi from './abi.json';

const contractAddress = "0xecc8A4D0c8468daECA4d681cb4512B5E35581AEf"

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-black via-slate-950 to-black text-slate-200 font-sans selection:bg-blue-500/30">

      {/* Glow Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute w-96 h-96 bg-blue-600/20 blur-3xl rounded-full top-10 left-10"></div>
        <div className="absolute w-96 h-96 bg-purple-600/20 blur-3xl rounded-full bottom-10 right-10"></div>
      </div>

      {/* Header */}
      <header className="relative z-50 border-b border-slate-800 bg-slate-900/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/30">
              S
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white">
              SECURE<span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-500">WALLET</span> AI
            </h1>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
            <span className="flex items-center gap-2 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
              Mainnet Protected
            </span>
          </div>

        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT */}
          <div className="lg:col-span-7 space-y-6">
            <section className="p-6 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-xl">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                ⚡ Risk Assessment Engine
              </h2>
              <Analyzer />
            </section>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-5 space-y-6">

            <section className="p-6 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-xl">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
                🤖 AI Knowledge Base
              </h2>
              <Chat />
            </section>

            {/* Security Card */}
            <div className="p-6 bg-linear-to-br from-blue-900/20 to-purple-900/20 border border-blue-500/20 rounded-2xl shadow-lg hover:scale-[1.02] transition-all">
              <h3 className="text-blue-400 font-bold mb-2 flex items-center gap-2 text-lg">
                🛡️ Security Protocol
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Always verify smart contract addresses before approving transactions. 
                <span className="text-blue-400 font-semibold"> Unlimited approvals </span> 
                can drain your wallet — our AI flags them as high risk instantly.
              </p>
            </div>

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-slate-600 py-6">
        Powered by AI • Web3 Security Layer
      </footer>

    </div>
  );
}

export default App;