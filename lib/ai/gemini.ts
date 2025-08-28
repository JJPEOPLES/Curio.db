'use client'

// Google Gemini AI for smart answers - works on Netlify!
const GOOGLE_AI_API_KEY = 'AIzaSyAmluArj0mfe_SzdbUR7A_wzJC0y-oxBjw';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent';

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

// Initialize AI (always ready with API)
export async function initializeAI(): Promise<boolean> {
  console.log('🚀 Google Gemini AI Ready!');
  return true;
}

// Generate smart shower thought answer
export async function generateShowerThoughtAnswer(question: string): Promise<string> {
  try {
    const prompt = `You are a curious and thoughtful person who loves exploring random questions. Give an interesting, factual, and engaging explanation for this shower thought. Keep it conversational but informative, around 2-3 sentences.

Question: ${question}

Answer:`;

    const response = await callGeminiAPI(prompt);
    return cleanupAnswer(response, question);
  } catch (error) {
    console.error('Error generating shower thought answer:', error);
    return getFallbackAnswer(question);
  }
}

// Generate smart tech answer
export async function generateTechAnswer(question: string): Promise<string> {
  try {
    const prompt = `You are a knowledgeable tech expert who explains computer and technology concepts clearly. Give an accurate, detailed but concise explanation about this tech question. Focus on the key technical details in 2-3 sentences.

Tech Question: ${question}

Explanation:`;

    const response = await callGeminiAPI(prompt);
    return cleanupAnswer(response, question);
  } catch (error) {
    console.error('Error generating tech answer:', error);
    return getFallbackTechAnswer(question);
  }
}

// Call Google Gemini API
async function callGeminiAPI(prompt: string): Promise<string> {
  const response = await fetch(`${GEMINI_API_URL}?key=${GOOGLE_AI_API_KEY}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: prompt
        }]
      }],
      generationConfig: {
        temperature: 0.8,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 150,
      },
      safetySettings: [
        {
          category: "HARM_CATEGORY_HARASSMENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
          category: "HARM_CATEGORY_HATE_SPEECH",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        }
      ]
    })
  });

  if (!response.ok) {
    throw new Error(`Gemini API error: ${response.status}`);
  }

  const data: GeminiResponse = await response.json();
  
  if (!data.candidates || data.candidates.length === 0) {
    throw new Error('No response from Gemini');
  }

  return data.candidates[0].content.parts[0].text;
}

// Clean up AI responses
function cleanupAnswer(answer: string, question: string): string {
  // Remove any unwanted prefixes
  answer = answer.replace(/^(Answer:|Explanation:|Response:)\s*/i, '');
  
  // Split into sentences and take first 2-3 good ones
  const sentences = answer.split(/(?<=[.!?])\s+/);
  const goodSentences = sentences.filter(s => {
    const trimmed = s.trim();
    return trimmed.length > 20 && 
           trimmed.length < 400 && 
           !trimmed.toLowerCase().includes('i cannot') &&
           !trimmed.toLowerCase().includes('i\'m sorry');
  });
  
  if (goodSentences.length === 0) {
    return getFallbackAnswer(question);
  }
  
  // Take first 2-3 sentences
  let cleanAnswer = goodSentences.slice(0, 3).join(' ').trim();
  
  // Ensure proper ending
  if (!cleanAnswer.match(/[.!?]$/)) {
    cleanAnswer += '.';
  }
  
  return cleanAnswer;
}

// Fallback answers for shower thoughts
function getFallbackAnswer(question: string): string {
  const fallbacks = [
    "That's a fascinating question that touches on human psychology, social conventions, and the quirky ways our world works!",
    "Great shower thought! This kind of question often reveals interesting patterns in how we organize society and language.",
    "This is the type of curious question that makes you think about the hidden logic behind everyday things we take for granted.",
    "Interesting observation! Questions like this often have surprising answers rooted in history, psychology, or practical considerations.",
    "That's a thought-provoking question that highlights how many 'obvious' things in our world actually have fascinating explanations."
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

// Fallback answers for tech questions
function getFallbackTechAnswer(question: string): string {
  const techFallbacks = [
    "This is a great tech question! The answer usually involves engineering trade-offs, cost considerations, and technical standards that evolved over time.",
    "Interesting computer-related question! The explanation often comes down to hardware limitations, software requirements, or industry standards.",
    "Good tech curiosity! The answer typically involves factors like performance, compatibility, power consumption, or manufacturing constraints.",
    "That's a solid technical question! The reasoning usually relates to system architecture, user needs, or technological evolution."
  ];
  return techFallbacks[Math.floor(Math.random() * techFallbacks.length)];
}