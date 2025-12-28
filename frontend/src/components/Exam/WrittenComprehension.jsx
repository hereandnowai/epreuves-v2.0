import React from 'react';

const WrittenComprehension = ({ responses, setResponses }) => {
  const questions = [
    {
      id: 'wc1',
      text: 'Selon le texte, quel est l\'avantage principal du télétravail ?',
      options: [
        'La réduction du stress lié aux transports.',
        'L\'augmentation du salaire.',
        'La possibilité de travailler la nuit.',
        'Le contact permanent avec les collègues.'
      ]
    },
    {
      id: 'wc2',
      text: 'Vrai ou Faux : Le télétravail est obligatoire pour tous les employés.',
      type: 'boolean',
      options: ['Vrai', 'Faux']
    },
    {
      id: 'wc3',
      text: 'Justifiez votre réponse à la question précédente en citant une phrase du texte.',
      type: 'text'
    }
  ];

  const handleOptionChange = (questionId, value) => {
    setResponses({ ...responses, [questionId]: value });
  };

  return (
    <div className="space-y-8">
      <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
        <h3 className="text-lg font-bold text-blue-800 mb-4">Document 1 : Le Télétravail en France</h3>
        <p className="text-gray-700 leading-relaxed">
          Le télétravail est devenu une pratique courante dans de nombreuses entreprises françaises. 
          Bien qu'il ne soit pas obligatoire, il est fortement encouragé pour réduire le stress des transports 
          et améliorer l'équilibre entre vie professionnelle et vie privée...
        </p>
      </div>

      <div className="space-y-6">
        {questions.map((q, index) => (
          <div key={q.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <p className="font-semibold text-gray-800 mb-4">
              {index + 1}. {q.text}
            </p>
            
            {q.type === 'text' ? (
              <textarea 
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-primary focus:border-primary"
                rows="3"
                placeholder="Votre réponse..."
                value={responses[q.id] || ''}
                onChange={(e) => handleOptionChange(q.id, e.target.value)}
              ></textarea>
            ) : (
              <div className="space-y-3">
                {q.options.map((option) => (
                  <label key={option} className="flex items-center p-3 rounded-lg border border-gray-100 hover:bg-gray-50 cursor-pointer transition">
                    <input 
                      type="radio" 
                      name={q.id} 
                      value={option}
                      checked={responses[q.id] === option}
                      onChange={() => handleOptionChange(q.id, option)}
                      className="h-4 w-4 text-primary focus:ring-primary"
                    />
                    <span className="ml-3 text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WrittenComprehension;
