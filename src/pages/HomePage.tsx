import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Users, TrendingUp } from 'lucide-react'
import './HomePage.css'

function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to BoatPoint</h1>
          <p>Your Professional Ticket-Selling Platform</p>
          <Link to="/events" className="cta-button">
            Browse Events <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose BoatPoint?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <Zap className="feature-icon" />
            <h3>Fast & Reliable</h3>
            <p>Lightning-fast ticket processing and secure transactions for peace of mind.</p>
          </div>
          <div className="feature-card">
            <Users className="feature-icon" />
            <h3>Easy to Use</h3>
            <p>Intuitive interface designed for both event organizers and attendees.</p>
          </div>
          <div className="feature-card">
            <TrendingUp className="feature-icon" />
            <h3>Analytics & Insights</h3>
            <p>Comprehensive analytics dashboard to track sales and attendee data.</p>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <h3>10,000+</h3>
          <p>Events Hosted</p>
        </div>
        <div className="stat">
          <h3>500K+</h3>
          <p>Tickets Sold</p>
        </div>
        <div className="stat">
          <h3>98%</h3>
          <p>Customer Satisfaction</p>
        </div>
      </section>
    </div>
  )
}

export default HomePage
