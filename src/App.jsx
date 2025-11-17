import React from 'react';
import './App.css';

const destinations = [
  {
    name: 'Georgia (Tbilisi)',
    region: 'Europe / Caucasus',
    attraction: 'Old Tbilisi, sulfur baths, Kazbegi mountains',
    why: 'Georgia attracts me with its mix of European and Asian culture, beautiful mountain villages, and warm hospitality. I want to explore Tbilisi’s colorful streets and scenic landscapes.'
  },
  {
    name: 'Serbia (Belgrade)',
    region: 'Europe',
    attraction: 'Belgrade Fortress, Skadarlija Street, Danube River',
    why: 'Serbia fascinates me because of its vibrant history, lively city life, and friendly locals. I want to see Belgrade’s fortress views and experience its cultural mix.'
  },
  {
    name: 'Azerbaijan (Baku)',
    region: 'Europe / Asia',
    attraction: 'Flame Towers, Old City, Caspian Sea boulevard',
    why: 'Azerbaijan blends modern skyscrapers with ancient culture. I want to walk through Baku’s Old City and see the unique architecture along the Caspian Sea.'
  },
  {
    name: 'Paris, France',
    region: 'Europe',
    attraction: 'Eiffel Tower, Louvre Museum, Seine River',
    why: 'Paris inspires me with its romance, art, and culture. I want to stroll along the Seine, enjoy French cafés, and see the Eiffel Tower at night.'
  }
]

const travelGoals = [
  'Visit all 7 continents',
  'Try local cuisine in at least 10 countries',
  'Learn basic phrases in 5 languages'
]

export default function App() {
  return (
    <div className="app-root">
      <header className="site-header">
        <h1>My Dream Destinations</h1>
        <p className="tagline">Exploring the world, one dream at a time</p>
      </header>

      <section className="about card">
        <h2>About My Travel Dreams</h2>
        <p>
          I love discovering new cultures, foods, and landscapes. Travel opens my
          eyes to different ways of living and teaches me about history and
          humanity. I am motivated by curiosity — each place has stories I want
          to explore.
        </p>
      </section>

      <section className="destinations card">
        <h2>Dream Destinations</h2>
        <div className="dest-list">
          {destinations.map((d, i) => (
            <article className="dest-item" key={i}>
              <h3 className="dest-name">{d.name}</h3>
              <p className="meta">
                <strong>Region:</strong> {d.region} • <strong>Main attraction:</strong> {d.attraction}
              </p>
              <p className="why">{d.why}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="goals card">
        <h2>Travel Goals</h2>
        <ul>
          {travelGoals.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
      </section>

      <footer className="site-footer">
        <p>Built with ❤️ • Ready to deploy on Vercel or Netlify</p>
      </footer>
    </div>
  )
}
