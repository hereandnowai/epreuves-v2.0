import React from 'react';

const AIResultView = ({ text, highlights, feedback, score }) => {
  const renderHighlightedText = () => {
    let result = text;
    // Simple replacement for demo purposes. 
    // In a real app, we'd use a more robust way to map highlights to text offsets.
    highlights.forEach((h) => {
      const regex = new RegExp(`(${h.text})`, 'gi');
      result = result.replace(regex, `<span class="bg-yellow-200 border-b-2 border-yellow-500 cursor-help group relative" title="${h.suggestion}">$1<span class="hidden group-hover:block absolute bottom-full left-0 bg-black text-white text-xs p-2 rounded shadow-lg z-10 w-48">${h.suggestion}</span></span>`);
    });
    return <div dangerouslySetInnerHTML={{ __html: result }} className="whitespace-pre-wrap font-serif text-lg leading-relaxed" />;
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Exam Results</h2>
          <div className="text-center">
            <span className="text-5xl font-black text-primary">{score}</span>
            <span className="text-gray-400 text-xl">/100</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-700 border-b pb-2">Written Production Analysis</h3>
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
              {renderHighlightedText()}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-700 border-b pb-2">AI Feedback</h3>
            <div className="prose prose-red max-w-none">
              <p className="text-gray-600 italic">"{feedback}"</p>
            </div>
            
            <div className="mt-6">
              <h4 className="font-bold text-gray-800 mb-3">Technical Breakdown:</h4>
              <ul className="space-y-2">
                {highlights.map((h, i) => (
                  <li key={i} className="flex items-start space-x-3 text-sm">
                    <span className={`mt-1 h-2 w-2 rounded-full flex-shrink-0 ${h.type === 'grammar' ? 'bg-red-500' : h.type === 'vocab' ? 'bg-blue-500' : 'bg-yellow-500'}`}></span>
                    <div>
                      <span className="font-semibold text-gray-700">"{h.text}"</span>
                      <span className="text-gray-500 mx-2">→</span>
                      <span className="text-green-600 font-medium">{h.suggestion}</span>
                      <span className="ml-2 text-xs text-gray-400 uppercase">({h.type})</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIResultView;
