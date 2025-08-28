'use client'

import { useState } from 'react'

const mockComponents = [
  {
    id: 1,
    name: "NVIDIA GeForce RTX 4090",
    category: "GPU",
    brand: "NVIDIA",
    description: "The ultimate gaming and content creation GPU with 24GB GDDR6X memory",
    specs: "24GB GDDR6X, 2520 MHz boost clock, 16384 CUDA cores",
    price: "$1,599",
    releaseDate: "October 2022"
  },
  {
    id: 2,
    name: "AMD Ryzen 9 7950X",
    category: "CPU",
    brand: "AMD",
    description: "16-core, 32-thread processor built on 5nm technology",
    specs: "16 cores, 32 threads, 4.5GHz base, 5.7GHz boost",
    price: "$699",
    releaseDate: "September 2022"
  },
  {
    id: 3,
    name: "Corsair Dominator Platinum RGB 32GB",
    category: "RAM",
    brand: "Corsair",
    description: "High-performance DDR5 memory with RGB lighting",
    specs: "32GB (2x16GB), DDR5-5600, CL36",
    price: "$299",
    releaseDate: "November 2021"
  },
  {
    id: 4,
    name: "Samsung 980 PRO 2TB",
    category: "Storage",
    brand: "Samsung",
    description: "PCIe 4.0 NVMe SSD with exceptional performance",
    specs: "2TB capacity, 7000 MB/s read, 5100 MB/s write",
    price: "$199",
    releaseDate: "September 2020"
  }
]

export default function ComponentsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'CPU', 'GPU', 'RAM', 'Storage', 'Motherboard', 'PSU', 'Cooling']

  const filteredComponents = mockComponents.filter(comp => 
    (selectedCategory === 'All' || comp.category === selectedCategory) &&
    (searchTerm === '' || comp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
     comp.brand.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-curious-blue to-curious-purple bg-clip-text text-transparent">
          Computer Components Database 💻
        </h1>
        <p className="text-xl text-gray-600">
          Satisfy your tech curiosity with detailed component specs and info! 🔧
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-200 mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search components or brands... 🔍"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-curious-blue focus:border-transparent"
            />
          </div>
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

      {/* Components Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredComponents.map((comp) => (
          <div key={comp.id} className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="mb-4">
              <div className="flex justify-between items-start mb-2">
                <span className="bg-curious-blue/10 text-curious-blue px-2 py-1 rounded text-sm font-medium">
                  {comp.category}
                </span>
                <span className="text-lg font-bold text-green-600">{comp.price}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-1">{comp.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{comp.brand} • {comp.releaseDate}</p>
            </div>

            <p className="text-gray-700 mb-4">{comp.description}</p>

            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <h4 className="font-medium text-gray-800 mb-1">Key Specs:</h4>
              <p className="text-sm text-gray-600">{comp.specs}</p>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-curious-blue text-white py-2 px-4 rounded-lg text-sm hover:bg-blue-600 transition-colors">
                View Details
              </button>
              <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                💾 Save
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredComponents.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No components found</h3>
          <p className="text-gray-500">Try adjusting your search or filters!</p>
        </div>
      )}

      {/* Add Component Button */}
      <div className="text-center mt-12">
        <button className="bg-curious-purple text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors curious-glow">
          ➕ Add Component to Database
        </button>
      </div>
    </div>
  )
}