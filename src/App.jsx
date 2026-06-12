import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Updates from './components/Updates';
import Contact from './components/Contact';

function App() {
  return (
    <div className="portfolio-app">
      <Navbar />
      
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Updates />
        <Contact />
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>© {new Date().getFullYear()} Chinmay Saraswat. Built with React & Vite.</p>
          <div className="footer-links">
            <a href="#home">Back to Top</a>
            <a href="https://github.com/chinmay-saraswat" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/chinmay-saraswat-786637255/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://leetcode.com/u/hii_devoo/" target="_blank" rel="noopener noreferrer">LeetCode</a>
          </div>
        </div>
      </footer>

      <style>{`
        .portfolio-app {
          position: relative;
          min-height: 100vh;
        }

        .footer {
          border-top: 1px solid var(--border-color);
          background: var(--bg-secondary);
          padding: 30px 0;
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-links {
          display: flex;
          gap: 24px;
        }

        .footer-links a {
          color: var(--text-secondary);
          transition: color var(--transition-fast);
        }

        .footer-links a:hover {
          color: var(--color-primary);
        }

        @media (max-width: 768px) {
          .footer-content {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
