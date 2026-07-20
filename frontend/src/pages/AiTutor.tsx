import React, { useState } from 'react';

const AiTutor: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;
    
    setLoading(true);
    // Mock AI response
    setTimeout(() => {
      setResponse(`AI Response: Here's the explanation for "${question}"...\n\n1. First key concept...\n2. Second key concept...\n3. Practical application...`);
      setLoading(false);
    }, 1000);
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-8">AI Tutor - Ask Your Doubts</h1>
      
      <div className="bg-white rounded-lg shadow p-8 space-y-6">
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3">Your Question</label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask anything about ECE concepts..."
            className="w-full p-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            rows={5}
          />
        </div>

        <button
          onClick={handleAsk}
          disabled={loading}
          className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Processing...' : 'Get Answer'}
        </button>

        {response && (
          <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6">
            <h3 className="font-semibold text-blue-900 mb-2">AI Response:</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{response}</p>
            <button
              onClick={() => setResponse(null)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Clear
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiTutor;
