const prisma = require('../lib/prisma');
const axios = require('axios');

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434/api/generate';

const gradeWrittenProduction = async (text) => {
  const prompt = `
    You are an expert DELF B1 French examiner. 
    Grade the following written production (max 25 marks) based on:
    1. Respect of the instruction (2 marks)
    2. Ability to present facts (4 marks)
    3. Ability to express thoughts (4 marks)
    4. Coherence and cohesion (3 marks)
    5. Vocabulary range and mastery (5 marks)
    6. Grammar and syntax (5 marks)
    7. Spelling (2 marks)

    Student Text: "${text}"

    Provide the response in JSON format with:
    - score: total score out of 25
    - feedback: detailed feedback for each criteria
    - highlights: an array of objects { text: "error text", suggestion: "correction", type: "grammar|vocab|spelling" }
  `;

  try {
    const response = await axios.post(OLLAMA_URL, {
      model: 'gpt-oss:20b',
      prompt: prompt,
      stream: false,
      format: 'json'
    });
    return JSON.parse(response.data.response);
  } catch (error) {
    console.error('AI Grading Error:', error);
    return { score: 0, feedback: 'AI grading failed', highlights: [] };
  }
};

const gradeOralProduction = async (transcript) => {
  const prompt = `
    You are an expert DELF B1 French examiner. 
    Grade the following oral production transcript (max 25 marks) based on:
    1. Fluency and continuity (5 marks)
    2. Vocabulary range (5 marks)
    3. Grammatical accuracy (5 marks)
    4. Pronunciation and intonation (5 marks)
    5. Ability to interact (5 marks)

    Transcript: "${transcript}"

    Provide the response in JSON format with:
    - score: total score out of 25
    - feedback: detailed feedback for each criteria
  `;

  try {
    const response = await axios.post(OLLAMA_URL, {
      model: 'gpt-oss:20b',
      prompt: prompt,
      stream: false,
      format: 'json'
    });
    return JSON.parse(response.data.response);
  } catch (error) {
    console.error('Oral AI Grading Error:', error);
    return { score: 0, feedback: 'Oral AI grading failed' };
  }
};

const submitExam = async (req, res) => {
  const { userId, responses } = req.body;
  
  // Mock Answer Key for MCQs
  const answerKey = {
    q1: 'Un projet de rénovation urbaine.',
    q2: 'Au centre culturel.',
    wc1: 'La réduction du stress lié aux transports.',
    wc2: 'Faux'
  };

  let mcqScore = 0;
  const totalMcqs = Object.keys(answerKey).length;

  Object.keys(answerKey).forEach(qId => {
    if (responses[qId] === answerKey[qId]) {
      mcqScore += (25 / totalMcqs);
    }
  });

  // AI Grading for Written Production
  const writtenAiResult = await gradeWrittenProduction(responses.writtenProduction || '');

  // AI Grading for Oral Production
  const oralAiResult = await gradeOralProduction(responses.oralProduction || '');

  const totalScore = mcqScore + writtenAiResult.score + oralAiResult.score;

  try {
    const assignment = await prisma.examAssignment.create({
      data: {
        studentId: userId,
        responses: responses,
        score: totalScore,
        feedback: {
          mcqScore,
          writtenAi: writtenAiResult,
          oralAi: oralAiResult
        },
        status: 'COMPLETED'
      }
    });
    res.json({ 
      message: 'Exam submitted successfully', 
      score: totalScore, 
      assignmentId: assignment.id,
      aiFeedback: {
        written: writtenAiResult,
        oral: oralAiResult
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit exam' });
  }
};



module.exports = { submitExam };
