
import { useState, useEffect } from 'react';

import Navbar from './components/navbar';
import Hero from './components/hero';
import CategorySection from './components/categorysection';
import BrowseItems from './pages/browseitems';
import HowItWorks from './components/howitworks';
import About from './pages/about';
import PostItem from './pages/postitem';
import Footer from './components/footer';
import Chatbot from './chatbot';

import './styles/global.css';

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="app" data-theme={theme}>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main>
        <Hero />
        <CategorySection />
        <BrowseItems />
        <HowItWorks />
        <About />
        <PostItem />
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;
