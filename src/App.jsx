import { useState } from 'react'
import './App.css'
import mainArt from './Assets/MAIN_ART.png'

function App() {
  const [activeScreenshot, setActiveScreenshot] = useState(0)
  const [activeAdventure, setActiveAdventure] = useState(0)
  
  const screenshots = [
    { title: "Semi-Open World", desc: "Explore freely at your own pace!" },
    { title: "Search for Clues", desc: "Find your missing brother!" },
    { title: "Character Customization", desc: "Change outfits as you progress!" },
    { title: "Mysterious Encounters", desc: "Meet strange new Pokémon!" }
  ]

  const adventureSlides = [
    {
      icon: "🔍",
      title: "A Personal Journey",
      description: "You're from Sinnoh, and you've come to search for your missing brother. Along the way, learn more about yourself and become an actor in your own adventure. A world full of mysteries and quests awaits!",
      gradient: "linear-gradient(135deg, #78C850 0%, #A7DB8D 100%)",
      image: null
    },
    {
      icon: "🗺️",
      title: "Semi-Open World",
      description: "Discover a game shaking up the Pokémon fan-game genre! Explore a semi-open world designed to be as pleasant as possible to play, whether you're a seasoned explorer or a cautious adventurer.",
      gradient: "linear-gradient(135deg, #F08030 0%, #FFA756 100%)",
      image: null
    },
    {
      icon: "👥",
      title: "Meet Laura & Yoann",
      description: "Play as Laura or Yoann, protagonists from Sinnoh on a quest to find their brother. Customize their outfits as the adventure progresses and make the journey truly yours!",
      gradient: "linear-gradient(135deg, #6890F0 0%, #9DB7F5 100%)",
      image: null
    },
    {
      icon: "❓",
      title: "Mysterious Pokémon",
      description: "Encounter strange and mysterious Pokémon throughout your journey. What secrets do they hold? Discover the truth as you progress through this unique adventure!",
      gradient: "linear-gradient(135deg, #F85888 0%, #FA92B2 100%)",
      image: null
    }
  ]

  const nextAdventure = () => {
    setActiveAdventure((prev) => (prev + 1) % adventureSlides.length)
  }

  const prevAdventure = () => {
    setActiveAdventure((prev) => (prev - 1 + adventureSlides.length) % adventureSlides.length)
  }

  const handleAdventureSwipe = (e) => {
    const touch = e.changedTouches[0]
    const swipeDistance = touch.clientX - e.target.dataset.startX
    
    if (Math.abs(swipeDistance) > 50) {
      if (swipeDistance > 0) {
        prevAdventure()
      } else {
        nextAdventure()
      }
    }
  }

  return (
    <div className="pokemon-page">
      {/* Floating Pokeball Decorations */}
      <div className="pokeball-bg pokeball-1"></div>
      <div className="pokeball-bg pokeball-2"></div>
      <div className="pokeball-bg pokeball-3"></div>

      {/* Hero Section */}
      <section className="hero-section" style={{ backgroundImage: `url(${mainArt})` }}>
        <div className="container">
          <div className="hero-content">
            <div className="game-logo">
              <div className="pixel-border">
                <h1 className="game-title">
                  <span className="title-pokemon">POKÉMON</span>
                  <span className="title-game">EDELWEISS</span>
                </h1>
              </div>
            </div>
            
            <p className="tagline">
              🌟 Go in search of your brother in a world full of mysteries! 🌟
            </p>
            
            <div className="download-section">
              <button className="pokeball-button" onClick={() => window.open('https://www.mediafire.com/file/afusw9q5zv0tg4a/Launcher_Edelweiss_Chronicles_EN.rar/file', '_blank')}>
                <div className="pokeball-top"></div>
                <div className="pokeball-middle">
                  <div className="pokeball-center">
                    <span className="download-text">DOWNLOAD</span>
                  </div>
                </div>
                <div className="pokeball-bottom"></div>
              </button>
              <p className="version-text">Version 2.2.0 | English • French Available</p>
            </div>

            <div className="hero-badges">
              <span className="badge-item">🗺️ Semi-Open World</span>
              <span className="badge-item">🎭 Story-Driven Adventure</span>
              <span className="badge-item">👕 Customizable Outfits</span>
            </div>
          </div>
        </div>
      </section>

      {/* Game Overview - Full Screen Carousel */}
      <section className="overview-section">
        <div className="adventure-carousel-fullscreen">
          <button className="carousel-arrow carousel-arrow-left" onClick={prevAdventure}>
            ‹
          </button>
          
          <div 
            className="carousel-container-fullscreen"
            onTouchStart={(e) => e.currentTarget.dataset.startX = e.touches[0].clientX}
            onTouchEnd={handleAdventureSwipe}
          >
            <div 
              className="carousel-track"
              style={{ transform: `translateX(-${activeAdventure * 100}%)` }}
            >
              {adventureSlides.map((slide, index) => (
                <div key={index} className="carousel-slide">
                  <div 
                    className="adventure-card-fullscreen"
                    style={{ background: slide.gradient }}
                  >
                    {slide.image && (
                      <div className="adventure-image-fullscreen">
                        <img src={slide.image} alt={slide.title} />
                      </div>
                    )}
                    <div className="adventure-content-fullscreen">
                      <h2 className="adventure-section-title">
                        <span className="title-icon">{slide.icon}</span>
                        YOUR ADVENTURE BEGINS
                      </h2>
                      <h3>{slide.title}</h3>
                      <p>{slide.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="carousel-arrow carousel-arrow-right" onClick={nextAdventure}>
            ›
          </button>
          
          <div className="carousel-dots">
            {adventureSlides.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${activeAdventure === index ? 'active' : ''}`}
                onClick={() => setActiveAdventure(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Screenshot Gallery */}
      <section className="gallery-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-icon">🎮</span>
              SNEAK PEEK
            </h2>
          </div>
          
          <div className="screenshot-display">
            <div className="gameboy-frame">
              <div className="screen-border">
                <div className="active-screenshot">
                  <div className="placeholder-screen">
                    <div className="screen-content">
                      <h3>{screenshots[activeScreenshot].title}</h3>
                      <p>{screenshots[activeScreenshot].desc}</p>
                      <div className="pixel-grass">🌱🌱🌱🌱🌱</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="gameboy-controls">
                {screenshots.map((_, index) => (
                  <button
                    key={index}
                    className={`screenshot-btn ${activeScreenshot === index ? 'active' : ''}`}
                    onClick={() => setActiveScreenshot(index)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-icon">⭐</span>
              STANDOUT FEATURES
            </h2>
          </div>
          
          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-emoji">🗺️</div>
              <h4>Semi-Open World</h4>
              <p>Explore freely</p>
            </div>
            <div className="feature-box">
              <div className="feature-emoji">📖</div>
              <h4>Story-Driven</h4>
              <p>Find your brother</p>
            </div>
            <div className="feature-box">
              <div className="feature-emoji">👕</div>
              <h4>Outfit System</h4>
              <p>Customize appearance</p>
            </div>
            <div className="feature-box">
              <div className="feature-emoji">🎯</div>
              <h4>Quests Galore</h4>
              <p>Many side missions</p>
            </div>
            <div className="feature-box">
              <div className="feature-emoji">❓</div>
              <h4>Mystery & Secrets</h4>
              <p>Uncover the truth</p>
            </div>
            <div className="feature-box">
              <div className="feature-emoji">💫</div>
              <h4>100% Free</h4>
              <p>Download now</p>
            </div>
          </div>
        </div>
      </section>

      {/* System Requirements */}
      <section className="specs-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-icon">⚙️</span>
              SYSTEM REQUIREMENTS
            </h2>
          </div>
          
          <div className="row g-4">
            <div className="col-md-6">
              <div className="specs-card minimum">
                <h3>⚡ MINIMUM</h3>
                <ul className="specs-list">
                  <li><strong>OS:</strong> Windows 7 or later</li>
                  <li><strong>Processor:</strong> Intel Core 2 Duo</li>
                  <li><strong>Memory:</strong> 2 GB RAM</li>
                  <li><strong>Graphics:</strong> OpenGL compatible</li>
                  <li><strong>Storage:</strong> 500 MB available space</li>
                </ul>
              </div>
            </div>
            
            <div className="col-md-6">
              <div className="specs-card recommended">
                <h3>🚀 RECOMMENDED</h3>
                <ul className="specs-list">
                  <li><strong>OS:</strong> Windows 10</li>
                  <li><strong>Processor:</strong> Intel Core i3 or better</li>
                  <li><strong>Memory:</strong> 4 GB RAM</li>
                  <li><strong>Graphics:</strong> Dedicated GPU</li>
                  <li><strong>Storage:</strong> 1 GB available space</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="community-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-icon">👥</span>
              JOIN THE COMMUNITY
            </h2>
            <p className="section-subtitle">Connect with thousands of trainers worldwide!</p>
          </div>
          
          <div className="social-grid">
            <a href="https://discord.gg/w9qbpRZFZX" target="_blank" rel="noopener noreferrer" className="social-card discord">
              <div className="social-icon">💬</div>
              <h4>Discord</h4>
              <p>Join our community</p>
            </a>
            <a href="https://shinessedelweissch.wixsite.com/edelweiss-chronicles/en" target="_blank" rel="noopener noreferrer" className="social-card reddit">
              <div className="social-icon">🌐</div>
              <h4>Official Website</h4>
              <p>More Info & Updates</p>
            </a>
            <a href="https://www.mediafire.com/file/afusw9q5zv0tg4a/Launcher_Edelweiss_Chronicles_EN.rar/file" target="_blank" rel="noopener noreferrer" className="social-card twitter">
              <div className="social-icon">🇬🇧</div>
              <h4>English Version</h4>
              <p>Download EN 2.2.0</p>
            </a>
            <a href="https://www.mediafire.com/file/2xfqu7wc4fs3t83/Launcher_Edelweiss_Chronicles_FR_2.2.0.zip/file" target="_blank" rel="noopener noreferrer" className="social-card youtube">
              <div className="social-icon">🇫🇷</div>
              <h4>French Version</h4>
              <p>Télécharger FR 2.2.0</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <h3>POKÉMON EDELWEISS CHRONICLES</h3>
              <p>By EURONS © GUZZPROD | ECTeam</p>
            </div>
            
            <div className="footer-links">
              <a href="https://www.mediafire.com/file/afusw9q5zv0tg4a/Launcher_Edelweiss_Chronicles_EN.rar/file" target="_blank" rel="noopener noreferrer">Download English</a>
              <a href="https://www.mediafire.com/file/2xfqu7wc4fs3t83/Launcher_Edelweiss_Chronicles_FR_2.2.0.zip/file" target="_blank" rel="noopener noreferrer">Download French</a>
              <a href="https://shinessedelweissch.wixsite.com/edelweiss-chronicles/credits" target="_blank" rel="noopener noreferrer">Credits</a>
              <a href="https://discord.gg/w9qbpRZFZX" target="_blank" rel="noopener noreferrer">Discord</a>
            </div>
            
            <div className="footer-disclaimer">
              <p>© 2022 BY EURONS © GUZZPROD - All rights reserved</p>
              <p>⚠️ This is a non-profit fan game. Pokémon © Nintendo/Game Freak.</p>
              <p>Not affiliated with or endorsed by Nintendo, Game Freak, or The Pokémon Company.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
