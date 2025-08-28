'use client'

// Smart AI for Render.io servers - we can run actual models!
let textGenerationPipeline: any = null;
let isInitializing = false;
let isServerSide = typeof window === 'undefined';

// Initialize AI - use transformers.js on both client and server
export async function initializeAI() {
  if (isInitializing) return false;
  if (textGenerationPipeline) return true;
  
  try {
    isInitializing = true;
    
    if (isServerSide) {
      console.log('🖥️ Server: Loading TinyLlama for Render.io...');
    } else {
      console.log('🌐 Client: Loading quantized model...');
    }
    
    const { pipeline, env } = await import('@xenova/transformers');
    
    // Configure for server deployment
    env.allowRemoteModels = true;
    env.allowLocalModels = true;
    
    // Use TinyLlama - perfect for Render's free tier (512MB RAM)
    textGenerationPipeline = await pipeline(
      'text-generation',
      'Xenova/TinyLlama-1.1B-Chat-v1.0',
      { 
        quantized: true,
        device: 'cpu', // Render free tier is CPU only
        progress_callback: (progress: any) => {
          if (progress.status === 'downloading') {
            console.log(`📥 Downloading: ${Math.round(progress.progress || 0)}%`);
          }
        }
      }
    );
    
    console.log('🚀 TinyLlama loaded successfully!');
    isInitializing = false;
    return true;
  } catch (error) {
    console.error('❌ TinyLlama failed, trying DistilGPT2:', error);
    
    try {
      // Fallback to smaller model
      const { pipeline } = await import('@xenova/transformers');
      textGenerationPipeline = await pipeline(
        'text-generation',
        'Xenova/distilgpt2',
        { quantized: true, device: 'cpu' }
      );
      console.log('✅ DistilGPT2 loaded as fallback');
      isInitializing = false;
      return true;
    } catch (fallbackError) {
      console.error('❌ All models failed:', fallbackError);
      isInitializing = false;
      return false;
    }
  }
}

// Generate an AI answer for a shower thought
export async function generateShowerThoughtAnswer(question: string): Promise<string> {
  try {
    if (!textGenerationPipeline) {
      const initialized = await initializeAI();
      if (!initialized) {
        return getFallbackAnswer(question);
      }
    }

    // Smart prompting for TinyLlama
    const prompt = `<|system|>
You are a curious person who loves explaining interesting questions. Give brief, engaging explanations.
<|user|>
${question}
<|assistant|>
That's fascinating! `;
    
    const result = await textGenerationPipeline(prompt, {
      max_new_tokens: 100,
      temperature: 0.8,
      top_p: 0.9,
      do_sample: true,
      repetition_penalty: 1.1,
      pad_token_id: 2
    });

    let answer = result[0].generated_text;
    
    // Extract assistant response
    const assistantStart = answer.indexOf('<|assistant|>');
    if (assistantStart !== -1) {
      answer = answer.substring(assistantStart + '<|assistant|>'.length).trim();
    } else {
      answer = answer.replace(prompt, '').trim();
    }
    
    return cleanupSmartAnswer(answer, question);
  } catch (error) {
    console.error('Error generating AI answer:', error);
    return getFallbackAnswer(question);
  }
}

// API-based AI generation (works on Netlify/Render)
async function generateAPIAnswer(question: string, type: 'shower-thought' | 'tech'): Promise<string> {
  try {
    // Use multiple free AI APIs as fallbacks
    const apis = [
      () => generateWithHuggingFace(question, type),
      () => generateWithGroq(question, type),
      () => generateWithOllama(question, type),
      () => generateSmartFallback(question, type)
    ];
    
    for (const apiCall of apis) {
      try {
        const result = await apiCall();
        if (result && result.length > 50) {
          return result;
        }
      } catch (apiError) {
        console.log('API failed, trying next...', apiError);
        continue;
      }
    }
    
    // If all APIs fail, use smart fallback
    return generateSmartFallback(question, type);
  } catch (error) {
    console.error('All AI APIs failed:', error);
    return generateSmartFallback(question, type);
  }
}

// Hugging Face Inference API (free tier)
async function generateWithHuggingFace(question: string, type: string): Promise<string> {
  const prompt = type === 'tech' 
    ? `Tech Question: ${question}\n\nExplanation: This involves`
    : `Shower Thought: ${question}\n\nExplanation: That's fascinating because`;
    
  const response = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: prompt,
      parameters: {
        max_new_tokens: 100,
        temperature: 0.8,
        return_full_text: false
      }
    })
  });
  
  if (!response.ok) throw new Error('HF API failed');
  
  const data = await response.json();
  return data[0]?.generated_text?.trim() || '';
}

// Groq API (free tier)
async function generateWithGroq(question: string, type: string): Promise<string> {
  // This would need an API key, but has generous free tier
  // For now, skip to next fallback
  throw new Error('Groq API not configured');
}

// Local Ollama (if running)
async function generateWithOllama(question: string, type: string): Promise<string> {
  try {
    const prompt = type === 'tech'
      ? `Explain this tech question briefly: ${question}`
      : `Explain this shower thought briefly: ${question}`;
      
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'llama3.2:1b',
        prompt: prompt,
        stream: false
      })
    });
    
    if (!response.ok) throw new Error('Ollama not available');
    
    const data = await response.json();
    return data.response?.trim() || '';
  } catch {
    throw new Error('Ollama not running');
  }
}

// Answer tech/computer questions with more specific context
export async function generateTechAnswer(question: string): Promise<string> {
  try {
    if (!textGenerationPipeline) {
      const initialized = await initializeAI();
      if (!initialized) {
        return getFallbackTechAnswer(question);
      }
    }

    // Smart prompting for tech questions
    const prompt = `<|system|>
You are a tech expert who explains computer concepts clearly and briefly. Focus on the key technical details.
<|user|>
${question}
<|assistant|>
Great tech question! `;

    const result = await textGenerationPipeline(prompt, {
      max_new_tokens: 120,
      temperature: 0.7,
      top_p: 0.9,
      do_sample: true,
      repetition_penalty: 1.1,
      pad_token_id: 2
    });

    let answer = result[0].generated_text;
    
    // Extract assistant response
    const assistantStart = answer.indexOf('<|assistant|>');
    if (assistantStart !== -1) {
      answer = answer.substring(assistantStart + '<|assistant|>'.length).trim();
    } else {
      answer = answer.replace(prompt, '').trim();
    }
    
    return cleanupSmartAnswer(answer, question);
  } catch (error) {
    console.error('Error generating tech answer:', error);
    return getFallbackTechAnswer(question);
  }
}

// Clean up AI-generated answers (legacy function)
function cleanupAnswer(answer: string, question: string): string {
  return cleanupSmartAnswer(answer, question);
}

// Smart cleanup for LLM responses
function cleanupSmartAnswer(answer: string, question: string): string {
  // Remove any remaining system tokens
  answer = answer.replace(/<\|.*?\|>/g, '');
  
  // Remove repetitive patterns
  answer = answer.replace(/(.{10,}?)\1+/g, '$1');
  
  // Split into sentences and clean up
  const sentences = answer.split(/(?<=[.!?])\s+/);
  const goodSentences = sentences.filter(s => {
    const trimmed = s.trim();
    return trimmed.length > 15 && 
           trimmed.length < 300 && 
           !trimmed.includes('Question:') &&
           !trimmed.includes('<|') &&
           !trimmed.includes('|>');
  });
  
  if (goodSentences.length === 0) {
    return getFallbackAnswer(question);
  }
  
  // Take first 2-4 good sentences
  let cleanAnswer = goodSentences.slice(0, 4).join(' ').trim();
  
  // Ensure proper ending
  if (!cleanAnswer.match(/[.!?]$/)) {
    cleanAnswer += '.';
  }
  
  // Remove any trailing incomplete thoughts
  const lastSentence = cleanAnswer.split(/[.!?]/).pop()?.trim();
  if (lastSentence && lastSentence.length < 10) {
    cleanAnswer = cleanAnswer.replace(lastSentence, '').trim();
  }
  
  return cleanAnswer;
}

// Fallback answers for when AI fails
function getFallbackAnswer(question: string): string {
  const fallbacks = [
    "That's a fascinating question! The answer often lies in how language and culture evolved over time.",
    "This is one of those questions that makes you think! It usually comes down to historical conventions and practical reasons.",
    "Great shower thought! The explanation often involves a mix of linguistics, history, and human psychology.",
    "This is the kind of question that keeps philosophers busy! There are usually multiple interesting perspectives to consider.",
    "What an intriguing observation! The answer often reveals something interesting about how humans think and communicate."
  ];
  
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

function getFallbackTechAnswer(question: string): string {
  const techFallbacks = [
    "This is a great tech question! The answer usually involves engineering trade-offs, cost considerations, and technical standards.",
    "Interesting computer-related question! The explanation often comes down to hardware limitations, software requirements, or industry standards.",
    "Good tech curiosity! The answer typically involves factors like performance, compatibility, power consumption, or manufacturing constraints.",
    "That's a solid technical question! The reasoning usually relates to system architecture, user needs, or technological evolution."
  ];
  
  return techFallbacks[Math.floor(Math.random() * techFallbacks.length)];
}

// Check if AI is ready
export function isAIReady(): boolean {
  return questionAnsweringPipeline !== null && textGenerationPipeline !== null;
}