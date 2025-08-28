import Link from 'next/link'

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-curious-blue via-curious-purple to-curious-pink bg-clip-text text-transparent">
          The Google of Shower Thoughts
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Ever wondered why we park in driveways and drive on parkways? 🤔 
          Welcome to CurioDB - where all those random 3AM questions finally get answers!
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/ask" className="bg-curious-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors curious-glow">
            Ask a Question 🚿
          </Link>
          <Link href="/browse" className="border-2 border-curious-purple text-curious-purple px-8 py-3 rounded-lg font-semibold hover:bg-curious-purple hover:text-white transition-colors">
            Browse Thoughts 💭
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white/60 backdrop-blur-sm p-6 rounded-xl border border-gray-200">
          <div className="text-4xl mb-4">🤖</div>
          <h3 className="text-xl font-semibold mb-2">AI-Powered Answers</h3>
          <p className="text-gray-600">Get instant answers to your weirdest questions from our AI brain</p>
        </div>
        <div className="bg-white/60 backdrop-blur-sm p-6 rounded-xl border border-gray-200">
          <div className="text-4xl mb-4">👥</div>
          <h3 className="text-xl font-semibold mb-2">Community Wisdom</h3>
          <p className="text-gray-600">Vote on answers and add your own insights to help others</p>
        </div>
        <div className="bg-white/60 backdrop-blur-sm p-6 rounded-xl border border-gray-200">
          <div className="text-4xl mb-4">💻</div>
          <h3 className="text-xl font-semibold mb-2">Tech Components DB</h3>
          <p className="text-gray-600">Explore computer components and satisfy your tech curiosity</p>
        </div>
      </div>

      {/* Recent Questions Preview */}
      <div className="bg-white/60 backdrop-blur-sm rounded-xl p-8 border border-gray-200">
        <h2 className="text-2xl font-bold mb-6 text-center">Recent Shower Thoughts 🚿</h2>
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="font-medium text-gray-800">Why do we say "after dark" when it's actually after light? 🌙</p>
            <p className="text-sm text-gray-600 mt-2">🤖 AI Answer: Because "dark" represents the absence of light, so "after dark" means after the light has gone away...</p>
            <div className="flex gap-2 mt-2">
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">👍 42</span>
              <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">👎 3</span>
            </div>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="font-medium text-gray-800">If you're waiting for the waiter, aren't you the waiter? 🤯</p>
            <p className="text-sm text-gray-600 mt-2">🤖 AI Answer: This is a classic example of linguistic ambiguity! The word "waiter" has different meanings...</p>
            <div className="flex gap-2 mt-2">
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">👍 89</span>
              <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">👎 12</span>
            </div>
          </div>
        </div>
        <div className="text-center mt-6">
          <Link href="/browse" className="text-curious-blue hover:text-curious-purple transition-colors font-semibold">
            See all questions →
          </Link>
        </div>
      </div>
    </div>
  )
}