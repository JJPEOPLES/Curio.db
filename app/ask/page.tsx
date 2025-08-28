'use client'

import { useState, useEffect } from 'react'
import { generateShowerThoughtAnswer, generateTechAnswer, initializeAI } from '@/lib/ai/gemini'

export default function AskPage() {
  const [question, setQuestion] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Shower Thoughts')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [aiReady, setAiReady] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [aiStatus, setAiStatus] = useState('🚀 Google Gemini Ready!')

  useEffect(() => {
    // Initialize AI (Gemini is always ready)
    const loadAI = async () => {
      const success = await initializeAI()
      setAiReady(true)
      setAiStatus('🚀 Google Gemini Ready!')
    }
    loadAI()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!question.trim()) return

    setIsSubmitting(true)
    
    try {
      // Submit question to database
      const questionResponse = await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: question.trim(),
          category: selectedCategory,
          askerName: 'Anonymous'
        })
      })

      const questionData = await questionResponse.json()

      if (questionData.success) {
        // Generate SMART AI answer with Gemini
        let aiAnswer = ''
        setAiStatus('🤔 Gemini thinking...')
        
        if (selectedCategory === 'Tech/Computers') {
          aiAnswer = await generateTechAnswer(question)
        } else {
          aiAnswer = await generateShowerThoughtAnswer(question)
        }
        
        setAiStatus('🚀 Google Gemini Ready!')

        // Save AI answer to database
        await fetch('/api/answers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            questionId: questionData.question.id,
            answer: aiAnswer,
            answerType: 'ai',
            authorName: 'CurioDB AI'
          })
        })

        setShowSuccess(true)
        setQuestion('')
        
        // Hide success message after 3 seconds
        setTimeout(() => setShowSuccess(false), 3000)
      } else {
        alert('Failed to submit question: ' + questionData.error)
      }
    } catch (error) {
      console.error('Error submitting question:', error)
      alert('Something went wrong! Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Fallback AI answer generators
  const generateShowerThoughtFallback = (question: string): string => {
    const fallbacks = [
      "That's a fascinating question! The answer often lies in how language and culture evolved over time. Many of these quirks come from historical conventions that stuck around even when they stopped making logical sense.",
      "This is one of those questions that makes you think! It usually comes down to practical reasons that made sense at the time, but now seem weird in hindsight.",
      "Great shower thought! The explanation often involves a mix of linguistics, history, and human psychology. Sometimes the 'illogical' things we do actually have deeper reasons.",
      "This is the kind of question that keeps philosophers busy! There are usually multiple interesting perspectives to consider.",
      "What an intriguing observation! The answer often reveals something interesting about how humans think and communicate."
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }

  const generateTechFallback = (question: string): string => {
    const techFallbacks = [
      "This is a great tech question! The answer usually involves engineering trade-offs, cost considerations, and technical standards that evolved over time in the computer industry.",
      "Interesting computer-related question! The explanation often comes down to hardware limitations, software requirements, or industry standards that were established decades ago.",
      "Good tech curiosity! The answer typically involves factors like performance, compatibility, power consumption, or manufacturing constraints that engineers had to work around.",
      "That's a solid technical question! The reasoning usually relates to system architecture, user needs, or technological evolution over the past few decades."
    ];
    return techFallbacks[Math.floor(Math.random() * techFallbacks.length)];
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-curious-blue to-curious-purple bg-clip-text text-transparent">
          Ask Your Shower Thought 🚿
        </h1>
        <p className="text-xl text-gray-600">
          Got a random question that's been bugging you? Drop it here and let AI + the community blow your mind! 🤯
        </p>
      </div>

      <div className="bg-white/60 backdrop-blur-sm rounded-xl p-8 border border-gray-200 mb-8">
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="question" className="block text-lg font-semibold text-gray-700 mb-3">
              What's your curious question? 🤔
            </label>
            <textarea
              id="question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Why do we call it 'rush hour' when nobody's moving? 🚗"
              className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-curious-blue focus:border-transparent resize-none text-lg"
              maxLength={500}
            />
            <div className="text-right text-sm text-gray-500 mt-2">
              {question.length}/500 characters
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-lg font-semibold text-gray-700 mb-3">
              Category 🏷️
            </label>
            <div className="flex flex-wrap gap-2">
              {['Shower Thoughts', 'Tech/Computers', 'Science', 'Language', 'Society', 'Random'].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    selectedCategory === category
                      ? 'bg-curious-blue text-white border-curious-blue'
                      : 'border border-gray-300 hover:bg-curious-blue hover:text-white hover:border-curious-blue'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* AI Status */}
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${aiReady ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`}></div>
              <span className="text-sm text-blue-700">
                {aiStatus}
              </span>
            </div>
            {!aiReady && (
              <div className="mt-2 text-xs text-blue-600">
                Connecting to Google Gemini...
              </div>
            )}
          </div>

          {/* Success Message */}
          {showSuccess && (
            <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2 text-green-800">
                <span className="text-xl">🎉</span>
                <span className="font-semibold">Question submitted successfully!</span>
              </div>
              <p className="text-green-700 mt-1">Your shower thought has been added to the database and AI has generated an answer!</p>
            </div>
          )}

          <button
            type="submit"
            disabled={!question.trim() || isSubmitting}
            className="w-full bg-curious-blue text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed curious-glow"
          >
            {isSubmitting ? 'Submitting... 🚀' : 'Submit Question 💭'}
          </button>
        </form>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="font-semibold text-yellow-800 mb-2">💡 Pro Tips for Great Questions:</h3>
        <ul className="text-yellow-700 space-y-1">
          <li>• Make it specific but relatable</li>
          <li>• Think about things that make you go "hmm..." 🤔</li>
          <li>• Don't worry if it sounds silly - the best questions often do!</li>
          <li>• Check if someone already asked it (but don't worry too much)</li>
        </ul>
      </div>
    </div>
  )
}