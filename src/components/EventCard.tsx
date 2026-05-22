import React, { useState } from 'react'
import { ShoppingCart, MapPin, Calendar } from 'lucide-react'
import './EventCard.css'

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

interface EventCardProps {
  event: Event
}

function EventCard({ event }: EventCardProps) {
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingItem = cart.find((item: any) => item.id === event.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.push({ ...event, quantity })
    }
    
    localStorage.setItem('cart', JSON.stringify(cart))
    alert(`Added ${quantity} ticket(s) to cart!`)
    setQuantity(1)
  }

  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })

  return (
    <div className="event-card">
      <div className="event-image">
        <span className="image-emoji">{event.image}</span>
        <span className="category-badge">{event.category}</span>
      </div>
      
      <div className="event-content">
        <h3>{event.title}</h3>
        
        <div className="event-meta">
          <div className="meta-item">
            <Calendar size={16} />
            <span>{formattedDate}</span>
          </div>
          <div className="meta-item">
            <MapPin size={16} />
            <span>{event.location}</span>
          </div>
        </div>

        <div className="availability">
          <span className="tickets-left">{event.available} tickets available</span>
        </div>

        <div className="price-section">
          <div className="price">${event.price}</div>
          <div className="quantity-control">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
            <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} />
            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
        </div>

        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default EventCard
