import React, { useState } from 'react';

const Analyzer = () => {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:8000/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text }),
            });
            const data = await res.json();
            setResult(data);
        } catch (error) {
            console.error("Connection failed", error);
        }
        setLoading(false);
    };

    const getRiskStyles = (risk) => {
        if (risk === 'High') return 'border-red-500 bg-red-950/30 text-red-400';
        if (risk === 'Medium') return 'border-yellow-500 bg-yellow-950/30 text-yellow-400';
        return 'border-green-500 bg-green-950/30 text-green-400';
    };

    return (
        <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-4">Transaction Analyzer</h2>
            <textarea 
                className="w-full p-4 bg-slate-950 text-white rounded-xl border border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none h-32"
                placeholder="Paste transaction hex or describe your intent..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button 
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition disabled:opacity-50"
            >
                {loading ? "Analyzing Data..." : "Analyze Transaction"}
            </button>

            {result && (
                <div className={`mt-6 p-5 rounded-xl border-2 ${getRiskStyles(result.risk)}`}>
                    <div className="flex justify-between items-center mb-3">
                        <span className="font-black tracking-widest uppercase">{result.type}</span>
                        <span className="text-xs font-bold px-2 py-1 bg-black/40 rounded">{result.risk} RISK</span>
                    </div>
                    <p className="text-sm mb-2 text-white"><strong>Note:</strong> {result.explanation}</p>
                    <p className="text-xs opacity-70 mb-4 italic">"{result.reason}"</p>
                    <div className="text-center pt-3 border-t border-white/10 font-black text-lg">
                        DECISION: {result.decision}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Analyzer;