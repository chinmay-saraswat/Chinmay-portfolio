import React from 'react';
import { Briefcase, Calendar, MapPin, TrendingUp } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Software Engineering Intern',
      company: 'Tecxed',
      period: 'Feb 2026 - Present',
      location: 'Remote',
      points: [
        'Architected a Docker-based orchestration platform, automating lifecycles to slash deployment time by 93% (45m → 3m).',
        'Built a real-time log aggregator via WebSockets, processing 10K+ events/min with sub-100ms metric visualization latency.',
        'Integrated FastAPI for an AI-driven matching engine, improving pet-compatibility scores by 35%.'
      ],
      metrics: [
        { label: 'Deployment reduction', val: '93%' },
        { label: 'WebSocket events/min', val: '10K+' },
        { label: 'Latency limit', val: '<100ms' },
        { label: 'Pet Match Score', val: '+35%' }
      ],
      tags: ['Docker', 'WebSockets', 'FastAPI', 'Python', 'System Design']
    },
    {
      role: 'Full Stack Developer Intern',
      company: 'NIELIT Haridwar',
      period: 'Aug 2025 - Feb 2026',
      location: 'Haridwar, India',
      points: [
        'Engineered a MERN stack Job Fair portal for 1,200+ users, maintaining 99.9% uptime and reducing processing time by 45%.',
        'Optimized RESTful APIs with MongoDB indexing, slashing response times by 81% (450ms → 85ms).',
        'Developed an OCR-based verification system, reducing manual onboarding time by 60%.'
      ],
      metrics: [
        { label: 'User database', val: '1,200+' },
        { label: 'System Uptime', val: '99.9%' },
        { label: 'API Response Time', val: '-81%' },
        { label: 'Onboarding effort', val: '-60%' }
      ],
      tags: ['MERN Stack', 'MongoDB Indexing', 'OCR Systems', 'RESTful APIs', 'Node.js']
    }
  ];

  return (
    <section id="experience" className="experience-section section">
      <div className="glow-blob purple" style={{ top: '30%', left: '-10%' }}></div>
      
      <div className="container">
        <h2 className="section-title">Professional <span className="gradient-text">Experience</span></h2>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot">
                <Briefcase size={18} />
              </div>
              
              <div className="timeline-content glass-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="role-title">{exp.role}</h3>
                    <h4 className="company-name gradient-text">{exp.company}</h4>
                  </div>
                  <div className="meta-details">
                    <span className="meta-item"><Calendar size={14} /> {exp.period}</span>
                    <span className="meta-item"><MapPin size={14} /> {exp.location}</span>
                  </div>
                </div>

                <ul className="points-list">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx}>{pt}</li>
                  ))}
                </ul>

                <div className="metrics-row">
                  {exp.metrics.map((met, mIdx) => (
                    <div key={mIdx} className="metric-chip">
                      <TrendingUp size={12} className="metric-icon" />
                      <span className="metric-value">{met.val}</span>
                      <span className="metric-label">{met.label}</span>
                    </div>
                  ))}
                </div>

                <div className="tags-row">
                  {exp.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tech-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .experience-section {
          position: relative;
        }

        .timeline {
          position: relative;
          max-width: 900px;
          margin: 0 auto;
          padding-left: 40px;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 15px;
          top: 8px;
          bottom: 8px;
          width: 2px;
          background: linear-gradient(180deg, var(--color-primary), var(--color-secondary));
          opacity: 0.3;
        }

        .timeline-item {
          position: relative;
          margin-bottom: 50px;
        }

        .timeline-item:last-child {
          margin-bottom: 0;
        }

        .timeline-dot {
          position: absolute;
          left: -40px;
          top: 20px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--bg-secondary);
          border: 2px solid var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-primary);
          z-index: 2;
          box-shadow: 0 0 10px rgba(56, 189, 248, 0.3);
          transition: all var(--transition-normal);
        }

        .timeline-item:hover .timeline-dot {
          background: var(--color-primary);
          color: var(--bg-primary);
          box-shadow: 0 0 15px var(--color-primary);
        }

        .timeline-content {
          padding: 30px;
          text-align: left;
        }

        .timeline-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 18px;
          margin-bottom: 18px;
          gap: 16px;
        }

        .role-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .company-name {
          font-size: 1.15rem;
          font-weight: 600;
          margin-top: 4px;
        }

        .meta-details {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 6px;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .points-list {
          list-style: none;
          margin-bottom: 24px;
        }

        .points-list li {
          position: relative;
          padding-left: 20px;
          margin-bottom: 12px;
          color: var(--text-secondary);
          font-size: 0.98rem;
        }

        .points-list li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: var(--color-primary);
          font-weight: bold;
        }

        .metrics-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          margin-bottom: 24px;
        }

        .metric-chip {
          background: rgba(30, 41, 59, 0.3);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-sm);
          padding: 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: all var(--transition-normal);
        }

        .metric-chip:hover {
          border-color: var(--color-primary);
          background: rgba(56, 189, 248, 0.05);
          transform: scale(1.03);
        }

        .metric-icon {
          color: var(--color-primary);
          margin-bottom: 4px;
        }

        .metric-value {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .metric-label {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-top: 2px;
        }

        .tags-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tech-tag {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-primary);
          background: rgba(56, 189, 248, 0.06);
          border: 1px solid rgba(56, 189, 248, 0.15);
          padding: 4px 10px;
          border-radius: 50px;
        }

        @media (max-width: 768px) {
          .timeline {
            padding-left: 20px;
          }
          .timeline::before {
            left: 5px;
          }
          .timeline-dot {
            left: -26px;
            width: 24px;
            height: 24px;
          }
          .timeline-dot svg {
            width: 12px;
            height: 12px;
          }
          .timeline-header {
            flex-direction: column;
            align-items: flex-start;
          }
          .meta-details {
            align-items: flex-start;
          }
          .metrics-row {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
