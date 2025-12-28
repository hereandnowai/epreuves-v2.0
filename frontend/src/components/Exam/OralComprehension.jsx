import React, { useState } from 'react';

const OralComprehension = ({ responses, setResponses }) => {
  const questions = [
    {
      id: 'q1',
      text: 'Quel est le sujet principal de ce document ?',
      options: [
        'Une nouvelle exposition d\'art.',
        'Un projet de rénovation urbaine.',
        'Un festival de musique locale.',
        'Une grève des transports.'
      ]
    },
    {
      id: 'q2',
      text: 'Où se déroule l\'événement mentionné ?',
      options: [
        'À la mairie.',
        'Dans un parc public.',
        'Au centre culturel.',
        'À la gare centrale.'
      ]
    }
  ];

  const handleOptionChange = (questionId, option) => {
    setResponses({ ...responses, [questionId]: option });
  };

  return (
    <div className="space-y-8">
      <div className="bg-red-50 p-6 rounded-xl border border-red-100">
        <h3 className="text-lg font-bold text-primary mb-4 flex items-center">
          <span className="mr-2">🎧</span> Écoutez le document sonore
        </h3>
        <audio controls className="w-full">
          <source src="/audio/exam-audio.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
        <p className="text-sm text-gray-500 mt-2 italic">
          Note: Vous entendrez le document deux fois.
        </p>
      </div>

      <div className="space-y-6">
        {questions.map((q, index) => (
          <div key={q.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <p className="font-semibold text-gray-800 mb-4">
              {index + 1}. {q.text}
            </p>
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
          </div>
        ))}
      </div>
    </div>
  );
};

export default OralComprehension;
