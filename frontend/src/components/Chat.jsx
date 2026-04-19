import React, { useState } from 'react';

const Chat = () => {
    const [query, setQuery] = useState('');
    const [reply, setReply] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChat = async () => {
        setLoading(true);
        const res = await fetch('http://localhost:8000/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question: query }),
        });
        const data = await res.json();
        setReply(data.answer);
        setLoading(false);
    };

    return (
        <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl mt-6">
            <h2 className="text-xl font-bold text-white mb-4">Crypto AI Chat</h2>
            <div className="flex gap-2">
                <input 
                    className="flex-1 p-3 bg-slate-950 text-white rounded-xl border border-slate-700 focus:outline-none"
                    placeholder="Ask a question..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button onClick={handleChat} className="bg-slate-700 text-white px-4 py-2 rounded-xl">
                    {loading ? "..." : "Ask"}
                </button>
            </div>
            {reply && <div className="mt-4 p-4 bg-slate-800 rounded-lg text-sm text-slate-300">{reply}</div>}
        </div>
    );
};

export default Chat;