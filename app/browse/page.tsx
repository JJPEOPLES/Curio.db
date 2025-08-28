'use client'

import { useState, useEffect } from 'react'

interface Question {
  id: number
  question: string
  category: string
  askerName: string
  upvotes: number
  downvotes: number
  isAnswered: boolean
  createdAt: string
  aiAnswer: string | null
  answers: any[]
  communityAnswers: any[]
}

export default function BrowsePage() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('votes')

  const categories = ['All', 'Shower Thoughts', 'Tech/Computers', 'Science', 'Language', 'Society', 'Random']

  useEffect(() => {
    fetchQuestions()
  }, [])

  const fetchQuestions = async () => {
    try {
      const response = await fetch('/api/questions')
      const data = await response.json()
      
      if (data.success) {
        setQuestions(data.questions)
      } else {
        console.error('Failed to fetch questions:', data.error)
      }
    } catch (error) {
      console.error('Error fetching questions:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredQuestions = questions.filter(q => 
    (selectedCategory === 'All' || q.category === selectedCategory) &&
    (searchTerm === '' || q.question.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours} hours ago`
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays === 1) return '1 day ago'
    return `${diffInDays} days ago`
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-curious-blue to-curious-purple bg-clip-text text-transparent">
          Browse Curious Questions 🔍
        </h1>
        <p className="text-xl text-gray-600">
          Dive into the collective curiosity of humanity! 🌊
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-200 mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search questions... 🔍"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-curious-blue focus:border-transparent"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-curious-blue focus:border-transparent"
          >
            <option value="votes">Most Voted</option>
            <option value="recent">Most Recent</option>
            <option value="answers">Most Answers</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                selectedCategory === category
                  ? 'bg-curious-blue text-white'
                  : 'border border-gray-300 hover:bg-curious-blue hover:text-white hover:border-curious-blue'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🤖</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">Loading questions...</h3>
          <p className="text-gray-500">Fetching the latest shower thoughts from the database!</p>
        </div>
      )}

      {/* Questions List */}
      {!loading && (
        <div className="space-y-6">
          {filteredQuestions.map((q) => (
            <div key={q.id} className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{q.question}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="bg-curious-blue/10 text-curious-blue px-2 py-1 rounded">{q.category}</span>
                    <span>👍 {q.upvotes}</span>
                    <span>👎 {q.downvotes}</span>
                    <span>💬 {q.answers.length} answers</span>
                    <span>⏰ {formatTimeAgo(q.createdAt)}</span>
                    <span className="text-xs text-gray-500">by {q.askerName}</span>
                  </div>
                </div>
              </div>

              {q.aiAnswer && (
                <div className="bg-blue-50 border-l-4 border-curious-blue p-4 rounded-r-lg mb-4">
                  <div className="flex items-start gap-2">
                    <span className="text-lg">🤖</span>
                    <div>
                      <p className="font-medium text-blue-900 mb-1">AI Answer:</p>
                      <p className="text-blue-800">{q.aiAnswer}</p>
                    </div>
                  </div>
                </div>
              )}

              {!q.aiAnswer && q.isAnswered && (
                <div className="bg-gray-50 border-l-4 border-gray-300 p-4 rounded-r-lg mb-4">
                  <p className="text-gray-600">💭 Community answers available - AI answer pending...</p>
                </div>
              )}

              {!q.isAnswered && (
                <div className="bg-yellow-50 border-l-4 border-yellow-300 p-4 rounded-r-lg mb-4">
                  <p className="text-yellow-700">🤔 No answers yet - be the first to respond!</p>
                </div>
              )}

              <div className="flex gap-2">
                <button className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm hover:bg-green-200 transition-colors">
                  👍 Upvote ({q.upvotes})
                </button>
                <button className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm hover:bg-red-200 transition-colors">
                  👎 Downvote ({q.downvotes})
                </button>
                <button className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm hover:bg-blue-200 transition-colors">
                  💬 Add Answer
                </button>
                <button className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm hover:bg-gray-200 transition-colors">
                  🔗 Share
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredQuestions.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🤔</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No questions found</h3>
          <p className="text-gray-500">Try adjusting your search or filters, or be the first to ask!</p>
        </div>
      )}
    </div>
  )
}