import React from 'react';

const WrittenProduction = ({ responses, setResponses }) => {
  const handleTextChange = (e) => {
    setResponses({ ...responses, writtenProduction: e.target.value });
  };

  return (
    <div className="space-y-8">
      <div className="bg-green-50 p-6 rounded-xl border border-green-100">
        <h3 className="text-lg font-bold text-green-800 mb-4">Sujet : Lettre de réclamation</h3>
        <p className="text-gray-700 leading-relaxed">
          Vous avez acheté un article sur Internet mais il est arrivé endommagé. 
          Écrivez une lettre au service client pour expliquer le problème et demander un remboursement ou un échange. 
          (160 à 180 mots)
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <label className="font-semibold text-gray-800">Votre texte :</label>
          <span className="text-sm text-gray-500">
            Mots : {(responses.writtenProduction || '').trim().split(/\s+/).filter(Boolean).length}
          </span>
        </div>
        <textarea 
          className="w-full border border-gray-300 rounded-lg p-4 focus:ring-primary focus:border-primary font-serif text-lg leading-relaxed"
          rows="15"
          placeholder="Commencez à écrire ici..."
          value={responses.writtenProduction || ''}
          onChange={handleTextChange}
        ></textarea>
      </div>
    </div>
  );
};

export default WrittenProduction;
