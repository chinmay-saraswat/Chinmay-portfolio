import { Mail, ArrowRight } from 'lucide-react';
import { Github, Linkedin, Leetcode } from './icons';

export default function Hero() {
  return (
    <section id="home" className="hero-section section animated-fade">
      {/* Glow blobs */}
      <div className="glow-blob blue"></div>
      <div className="glow-blob purple" style={{ top: '20%', left: '80%' }}></div>

      <div className="container hero-container">
        <div className="hero-content">
          <div className="badge animated-slide-up">
            <span className="badge-pulse"></span>
            Open for full-time opportunities (Class of 2026)
          </div>
          
          <h1 className="hero-title animated-slide-up" style={{ animationDelay: '0.1s' }}>
            Hi, I'm <span className="gradient-text">Chinmay Saraswat</span>
          </h1>
          
          <h2 className="hero-subtitle animated-slide-up" style={{ animationDelay: '0.2s' }}>
            Building High-Performance Orchestrations & Full Stack Ecosystems
          </h2>
          
          <p className="hero-description animated-slide-up" style={{ animationDelay: '0.3s' }}>
            A passionate Computer Science student and software engineer. Specialized in architecting ultra-fast Docker orchestration platforms, WebSockets, real-time log aggregators, and robust full-stack applications.
          </p>

          <div className="hero-actions animated-slide-up" style={{ animationDelay: '0.4s' }}>
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>

          <div className="hero-socials animated-slide-up" style={{ animationDelay: '0.5s' }}>
            <a href="https://github.com/chinmay-saraswat" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
              <Github size={22} />
            </a>
            <a href="https://www.linkedin.com/in/chinmay-saraswat-786637255/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <Linkedin size={22} />
            </a>
            <a href="https://leetcode.com/u/hii_devoo/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LeetCode">
              <Leetcode size={22} />
            </a>
            <a href="mailto:chinmaysaraswat2003@gmail.com" className="social-link" aria-label="Email">
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 130px;
          padding-bottom: 60px;
          text-align: left;
        }

        .hero-container {
          display: flex;
          align-items: center;
        }

        .hero-content {
          max-width: 800px;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(56, 189, 248, 0.08);
          border: 1px solid rgba(56, 189, 248, 0.2);
          color: var(--color-primary);
          padding: 8px 16px;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 24px;
          letter-spacing: 0.5px;
        }

        .badge-pulse {
          width: 8px;
          height: 8px;
          background: var(--color-primary);
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.7);
          animation: pulse 1.8s infinite;
        }

        @keyframes pulse {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.7);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 8px rgba(56, 189, 248, 0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(56, 189, 248, 0);
          }
        }

        .hero-title {
          font-size: 4.2rem;
          font-weight: 800;
          letter-spacing: -2px;
          line-height: 1.1;
          margin-bottom: 16px;
        }

        .hero-subtitle {
          font-size: 2.2rem;
          font-weight: 600;
          color: var(--text-secondary);
          line-height: 1.25;
          margin-bottom: 24px;
          letter-spacing: -0.5px;
        }

        .hero-description {
          font-size: 1.15rem;
          color: var(--text-secondary);
          margin-bottom: 40px;
          max-width: 680px;
          line-height: 1.7;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          margin-bottom: 48px;
        }

        .hero-socials {
          display: flex;
          gap: 20px;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(30, 41, 59, 0.4);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          transition: all var(--transition-normal);
        }

        .social-link:hover {
          color: var(--color-primary);
          border-color: var(--color-primary);
          transform: translateY(-3px);
          box-shadow: 0 4px 12px rgba(56, 189, 248, 0.15);
        }

        @media (max-width: 768px) {
          .hero-section {
            padding-top: 110px;
            text-align: center;
          }
          .hero-container {
            justify-content: center;
          }
          .badge {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-title {
            font-size: 2.8rem;
          }
          .hero-subtitle {
            font-size: 1.6rem;
          }
          .hero-description {
            font-size: 1rem;
          }
          .hero-actions {
            justify-content: center;
            flex-direction: column;
            gap: 12px;
          }
          .hero-socials {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
