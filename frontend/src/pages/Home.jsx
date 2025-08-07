import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/global.css';

const Home = () => (
  <div className="container home">
    <h1>Welcome to FlavorAI</h1>
    <p>Discover, create, and manage smart recipes powered by AI.</p>
    <div className="cta-buttons">
      <Link to="/recipes" className="btn">Explore Recipes</Link>
      <Link to="/ai" className="btn btn-secondary">Generate with AI</Link>
    </div>
  </div>
);

export default Home;
