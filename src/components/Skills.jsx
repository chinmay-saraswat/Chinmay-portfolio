import React from 'react';
import { Cpu, Server, Network } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages & Frameworks',
      icon: <Cpu className="category-icon" />,
      skills: [
        'C++', 'JavaScript', 'Java', 'Python', 
        'React', 'Next.js', 'Node.js', 'FastAPI', 'Tailwind CSS'
      ]
    },
    {
      title: 'Cloud, DevOps & Databases',
      icon: <Server className="category-icon" />,
      skills: [
        'AWS (EC2, S3, Lambda)', 'Docker', 'CI/CD', 'Git',
        'MongoDB', 'PostgreSQL', 'Redis', 'RabbitMQ'
      ]
    },
    {
      title: 'Software Engineering Concepts',
      icon: <Network className="category-icon" />,
      skills: [
        'Microservices', 'System Design', 'Distributed Systems',
        'RESTful APIs', 'ACID Transactions', 'OOP'
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section section">
      <div className="glow-blob purple" style={{ bottom: '20%', left: '-10%' }}></div>

      <div className="container">
        <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>

        <div className="grid-3">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skills-card glass-card">
              <div className="card-header">
                <div className="icon-box">
                  {category.icon}
                </div>
                <h3 className="category-title">{category.title}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-section {
          position: relative;
        }

        .skills-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          height: 100%;
          text-align: left;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 16px;
        }

        .icon-box {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          background: rgba(139, 92, 246, 0.08);
          border: 1px solid rgba(139, 92, 246, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-secondary);
        }

        .category-icon {
          width: 20px;
          height: 20px;
        }

        .category-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .skill-pill {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
          background: rgba(30, 41, 59, 0.4);
          border: 1px solid var(--border-color);
          padding: 6px 14px;
          border-radius: 50px;
          transition: all var(--transition-fast);
          cursor: default;
        }

        .skill-pill:hover {
          color: var(--color-primary);
          border-color: var(--color-primary);
          background: rgba(56, 189, 248, 0.05);
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(56, 189, 248, 0.1);
        }
      `}</style>
    </section>
  );
}
