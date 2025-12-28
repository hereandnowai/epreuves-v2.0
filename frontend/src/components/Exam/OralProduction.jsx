import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, Play, Square } from 'lucide-react';

const OralProduction = ({ responses, setResponses }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [botMessage, setBotMessage] = useState('Bonjour ! Je suis votre examinateur virtuel. Êtes-vous prêt pour l\'entretien dirigé ?');
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'fr-FR';

      recognitionRef.current.onresult = (event) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            setTranscript((prev) => prev + event.results[i][0].transcript + ' ');
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      setResponses({ ...responses, oralProduction: transcript });
    } else {
      setTranscript('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-8">
      <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 flex items-center space-x-6">
        <div className="h-24 w-24 bg-purple-200 rounded-full flex items-center justify-center animate-pulse">
          <Volume2 className="h-12 w-12 text-purple-600" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-purple-800 mb-2">Examinateur Virtuel</h3>
          <p className="text-gray-700 italic">"{botMessage}"</p>
          <button 
            onClick={() => speak(botMessage)}
            className="mt-3 flex items-center text-sm font-semibold text-purple-600 hover:text-purple-800"
          >
            <Play className="h-4 w-4 mr-1" /> Réécouter
          </button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm text-center">
        <h4 className="text-xl font-bold text-gray-800 mb-6">Votre Réponse</h4>
        
        <div className="flex justify-center mb-8">
          <button 
            onClick={toggleListening}
            className={`h-20 w-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${isListening ? 'bg-red-500 hover:bg-red-600 animate-bounce' : 'bg-primary hover:bg-red-700'}`}
          >
            {isListening ? <MicOff className="h-10 w-10 text-white" /> : <Mic className="h-10 w-10 text-white" />}
          </button>
        </div>

        <div className="min-h-[150px] p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300 text-left">
          {transcript ? (
            <p className="text-gray-800 leading-relaxed">{transcript}</p>
          ) : (
            <p className="text-gray-400 italic">Cliquez sur le micro pour commencer à parler...</p>
          )}
        </div>
        
        {isListening && (
          <p className="text-red-500 text-sm mt-4 font-medium animate-pulse">
            Enregistrement en cours...
          </p>
        )}
      </div>

      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h5 className="font-bold text-gray-700 mb-2">Consignes :</h5>
        <ul className="text-sm text-gray-600 list-disc ml-5 space-y-1">
          <li>Présentez-vous brièvement.</li>
          <li>Parlez de vos projets futurs.</li>
          <li>Répondez aux questions de l'examinateur.</li>
        </ul>
      </div>
    </div>
  );
};

export default OralProduction;
