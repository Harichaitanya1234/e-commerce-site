import React from 'react'
import './Home.css';
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <div className="home">
        <div className="banner">
          <div className='banner-text'>
            <section className='text'>Welcome to Our Shoe Store!</section>
            <section className='intro'>Discover amazing products at great prices..</section>
          </div>
          <section className='banner-img'>
            <img className="img-fit" src="/src/assets/banner.png" alt="banner" />
          </section>
        </div>
        <section className="featured">
          <h2>Featured Brands</h2>
          <div className='brand-grid'>
            <Link to = "/brand/adidas">
            <img src="src/assets/adidas.png" alt="Adidas" />
            </Link>
            <Link to = "/brand/nike">
            <img src="src/assets/nike.png" alt="Nike" />
            </Link>
            <Link to = "/brand/puma">
            <img src="src/assets/puma.png" alt="Puma" />
            </Link>
            <Link to = "/brand/reebok">
            <img src="src/assets/reebok.png" alt="Reebok" />
            </Link>
            <Link to = "/brand/skechers">
            <img src="src/assets/Skechers.png" alt="Skechers" />
            </Link>
            <Link to = "/brand/redtape">
            <img src="src/assets/redtape.png" alt="Redtape" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Home
