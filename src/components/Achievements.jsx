import React from 'react';
import { Award, Code2, Trophy, ShieldAlert, Cpu } from 'lucide-react';

export default function Achievements() {
  const achievementsList = [
    {
      title: 'Algorithms & Coding Competitions',
      icon: <Code2 className="ach-icon" />,
      bullets: [
        <span>Solved 500+ Data Structures & Algorithms problems across <a href="https://leetcode.com/u/hii_devoo/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>LeetCode</a>, CodeStudio, and other platforms.</span>,
        'Expertise in Advanced Graphs, Dynamic Programming, and Optimization techniques.',
        'Led team to the National Finals of the Smart India Hackathon (SIH).'
      ]
    },
    {
      title: 'Robotics, Ideathons & Athletics',
      icon: <Trophy className="ach-icon" style={{ color: '#fbbf24' }} />,
      bullets: [
        'Secured 2nd Rank (Consecutive) in Robo War as Team Lead.',
        'Secured 3rd Rank in Inter-University Ideathon.',
        'Recognized National Taekwondo Player.'
      ]
    },
    {
      title: 'Professional Certifications',
      icon: <Award className="ach-icon" style={{ color: '#f43f5e' }} />,
      bullets: [
        'IBM Certified: AI/ML Specialization.',
        'Udemy: Expert-Level Python & DSA.',
        'Validated mastery in high-performance computing and enterprise-grade system architecture.'
      ]
    }
  ];

  return (
    <section id="achievements" className="achievements-section section">
      <div className="glow-blob blue" style={{ top: '10%', left: '80%' }}></div>

      <div className="container">
        <h2 className="section-title">Key <span className="gradient-text">Achievements</span></h2>

        <div className="grid-3">
          {achievementsList.map((ach, idx) => (
            <div key={idx} className="ach-card glass-card">
              <div className="ach-header">
                <div className="ach-icon-container">
                  {ach.icon}
                </div>
                <h3 className="ach-card-title">{ach.title}</h3>
              </div>

              <ul className="ach-bullets">
                {ach.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="ach-bullet-item">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .achievements-section {
          position: relative;
        }

        .ach-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          height: 100%;
          text-align: left;
        }

        .ach-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .ach-icon-container {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: rgba(251, 191, 36, 0.08);
          border: 1px solid rgba(251, 191, 36, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fbbf24;
        }

        .ach-icon {
          width: 22px;
          height: 22px;
        }

        .ach-card-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .ach-bullets {
          list-style: none;
          padding-left: 0;
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .ach-bullet-item {
          position: relative;
          padding-left: 18px;
          margin-bottom: 12px;
        }

        .ach-bullet-item:last-child {
          margin-bottom: 0;
        }

        .ach-bullet-item::before {
          content: '✦';
          position: absolute;
          left: 0;
          color: var(--color-primary);
          font-size: 0.8rem;
          top: 1px;
        }
      `}</style>
    </section>
  );
}
