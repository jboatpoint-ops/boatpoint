import React, { useState } from 'react'
import { Search, Filter } from 'lucide-react'
import EventCard from '../components/EventCard'
import './EventsPage.css'

interface Event {
  id: number
  title: string
  date: string
  location: string
  price: number
  image: string
  category: string
  available: number
}

const SAMPLE_EVENTS: Event[] = [
  {
    id: 1,
    title: 'Tech Conference 2026',
    date: '2026-06-15',
    location: 'San Francisco, CA',
    price: 199,
    image: '🎤',
    category: 'Conference',
    available: 450
  },
  {
    id: 2,
    title: 'Summer Music Festival',
    date: '2026-07-20',
    location: 'Austin, TX',
    price: 89,
    image: '🎵',
    category: 'Music',
    available: 2000
  },
  {
    id: 3,
    title: 'Business Networking Expo',
    date: '2026-06-10',
    location: 'New York, NY',
    price: 149,
    image: '💼',
    category: 'Business',
    available: 800
  },
  {
    id: 4,
    title: 'Film Festival',
    date: '2026-08-05',
    location: 'Los Angeles, CA',
    price: 45,
    image: '🎬',
    category: 'Entertainment',
    available: 1200
  },
  {
    id: 5,
    title: 'Sports Championship',
    date: '2026-07-10',
    location: 'Chicago, IL',
    price: 129,
    image: '⚽',
    category: 'Sports',
    available: 3500
  },
  {
    id: 6,
    title: 'Art Exhibition Opening',
    date: '2026-06-25',
    location: 'Miami, FL',
    price: 35,
    image: '🎨',
    category: 'Art',
    available: 500
  },
]

function EventsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('date')

  const categories = ['All', ...new Set(SAMPLE_EVENTS.map(e => e.category))]

  let filtered = SAMPLE_EVENTS.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price)
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price)
  } else if (sortBy === 'date') {
    filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  }

  return (
    <div className="events-page">
      <h1>Browse Events</h1>
      
      <div className="filters-section">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search events or locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <label>Category</label>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Sort By</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date">Date</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="results-info">
        <p>{filtered.length} events found</p>
      </div>

      <div className="events-grid">
        {filtered.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="no-results">
          <p>No events found. Try adjusting your filters.</p>
        </div>
      )}
    </div>
  )
}

export default EventsPage
