import React from 'react';
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import About from './About';
import Photography from './Photography';
import Writing from './Writing';
import Article from './Article';
import './App.css';

export default function App() {
  const { pathname } = useLocation();
  return <div className={(pathname === "/photography" || pathname === "/photography/") ? "App photography-shell" : "App"}><a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><NavLink className="wordmark" to="/" aria-label="Zi Gao home">Zi Gao<span>.</span></NavLink><nav aria-label="Main navigation"><NavLink end to="/">Writing</NavLink><NavLink to="/photography">Photography</NavLink><NavLink to="/about">About</NavLink></nav></header>
    <main id="main" tabIndex="-1"><Routes><Route path="/" element={<Writing />} /><Route path="/writing/on-doing-productive-work-with-ai" element={<Article />} /><Route path="/techblog" element={<Navigate to="/" replace />} /><Route path="/photography" element={<Photography />} /><Route path="/about" element={<About />} /><Route path="*" element={<section className="writing-page"><h1>Page not found</h1><p>Use the navigation to find Writing, Photography, or About.</p></section>} /></Routes></main>
  </div>;
}
