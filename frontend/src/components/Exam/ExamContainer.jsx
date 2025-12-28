import React, { useState } from 'react';
import ExamTimer from './ExamTimer';
import OralComprehension from './OralComprehension';
import WrittenComprehension from './WrittenComprehension';
import WrittenProduction from './WrittenProduction';
import OralProduction from './OralProduction';
import AIResultView from './AIResultView';
import axios from 'axios';

const ExamContainer = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [responses, setResponses] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const totalSteps = 4;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const response = await axios.post('http://localhost:5002/api/exam/submit', {
        userId: user.id,
        responses: responses
      });
      setResult(response.data);
    } catch (error) {
      alert('Failed to submit exam');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleTimeUp = () => {
    alert('Time is up! Your exam will be submitted automatically.');
    // Submit logic here
  };

  const steps = [
    { id: 1, name: 'Oral Comprehension' },
    { id: 2, name: 'Written Comprehension' },
    { id: 3, name: 'Written Production' },
    { id: 4, name: 'Oral Production' },
  ];

  if (result) {
    return (
      <AIResultView 
        text={responses.writtenProduction}
        highlights={result.aiFeedback.highlights}
        feedback={result.aiFeedback.feedback}
        score={result.score}
      />
    );
  }

  if (isSubmitting) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] space-y-6">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary"></div>
        <h2 className="text-2xl font-bold text-gray-800">AI is grading your exam...</h2>
        <p className="text-gray-500">This may take a few moments.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      {/* Exam Header */}
      <div className="bg-gray-50 p-6 border-b flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">DELF B1 - French Exam</h2>
          <p className="text-gray-500">Part {currentStep}: {steps[currentStep - 1].name}</p>
        </div>
        <ExamTimer initialMinutes={100} onTimeUp={handleTimeUp} />
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-2">
        <div 
          className="bg-primary h-2 transition-all duration-500" 
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        ></div>
      </div>

      {/* Exam Content */}
      <div className="p-8 min-h-[500px]">
        {currentStep === 1 && (
          <div className="animate-fadeIn">
            <OralComprehension responses={responses} setResponses={setResponses} />
          </div>
        )}
        {currentStep === 2 && (
          <div className="animate-fadeIn">
            <WrittenComprehension responses={responses} setResponses={setResponses} />
          </div>
        )}
        {currentStep === 3 && (
          <div className="animate-fadeIn">
            <WrittenProduction responses={responses} setResponses={setResponses} />
          </div>
        )}
        {currentStep === 4 && (
          <div className="animate-fadeIn">
            <OralProduction responses={responses} setResponses={setResponses} />
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="bg-gray-50 p-6 border-t flex justify-between">
        <button 
          onClick={handlePrev}
          disabled={currentStep === 1}
          className={`px-6 py-2 rounded-lg font-semibold transition ${currentStep === 1 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          Previous
        </button>
        <div className="flex space-x-4">
          <button className="px-6 py-2 text-gray-600 font-medium hover:text-gray-800 transition">
            Save Draft
          </button>
          <button 
            onClick={handleNext}
            className="bg-primary text-white px-8 py-2 rounded-lg font-semibold hover:bg-red-700 transition shadow-md"
          >
            {currentStep === totalSteps ? 'Submit Exam' : 'Next Part'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExamContainer;
